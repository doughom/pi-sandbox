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
            cost: { input: 1, output: 1, cacheRead: 1, cacheWrite: 1 }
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

            for (const level of model.capabilities.reasoning.allowed_options) {
              if (level in map) {
                map[level as ModelThinkingLevel] = level;
              }
              if (level == "on") {
                map.medium = "medium";
              }
              if (level == "off") {
                map.off = "none"
              }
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
