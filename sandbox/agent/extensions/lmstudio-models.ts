import type { ExtensionAPI, ProviderModelConfig } from "@earendil-works/pi-coding-agent";
import type { ModelThinkingLevel } from "@earendil-works/pi-ai";


export default function (pi: ExtensionAPI) {
  pi.on("session_start", async (event, ctx) => {
    const response = await fetch("http://host.docker.internal:1234/api/v1/models");
    if (response.ok) {
      const data = await response.json();
      const models: ProviderModelConfig[] = []

      for (const model of data.models) {
        if (model.type == "llm") {

          var contextLength = model.max_context_length;
          if (model.loaded_instances.length > 0) {
            contextLength = model.loaded_instances[0].config.context_length;
          }

          const config: ProviderModelConfig = {
            id: model.key,
            name: model.display_name,
            reasoning: model.capabilities.reasoning != null,
            contextWindow: contextLength,
            maxTokens: contextLength / 2,
            input: ["text"],
            cost: { input: 2, output: 10, cacheRead: 0.1, cacheWrite: 2.5 }
          };

          if (config.reasoning) {
            const map: Record<ModelThinkingLevel, string | null> = {
              off: null,
              minimal: null,
              low: null,
              medium: null,
              high: null,
              xhigh: null,
              max: null
            };

            const allowedLevels: string[] = model.capabilities.reasoning.allowed_options;
            for (const level of allowedLevels) {
              if (level in map) {
                map[level as ModelThinkingLevel] = level;
              }

              if (level == "off") {
                map.off = "none";
              }
            }

            if (allowedLevels.includes("on")) {
              map.high = "high";
            }

            config.thinkingLevelMap = map;
          }

          models.push(config);
        }
      }

      pi.registerProvider("lmstudio", {
        api: "openai-completions",
        apiKey: "lmstudio",
        baseUrl: "http://host.docker.internal:1234/v1",
        models: models
      });

      ctx.ui.notify(`Registered ${models.length} model(s)`);
    }
  });
}
