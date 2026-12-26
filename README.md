# Pi Sandbox
Run the [Pi coding agent](https://pi.dev) inside a [Docker Sandbox](https://docs.docker.com/ai/sandboxes) with restricted network access.

## Requirements
- Docker Sandbox v0.45.0 or newer

## Usage
```shell

sbx run ghcr.io/doughom/pi-sandbox:latest
```
See all of the available verions [here](https://github.com/doughom/pi-sandbox/pkgs/container/pi-sandbox).

## Sandbox Lifecycle
If the scripts in the table exist in your repository, they will run during that phase of the [sandbox lifecycle](https://github.com/docker/sandbox-kit-spec/blob/main/docs/spec/capabilities/com.docker.sandbox/lifecycle@1.md).

|Path|Network Access|Execution|Purpose|
|-|-|-|-|
|`.sbx/install.sh`|Package registries|Once during creation|`npm install`, `uv sync`, etc.|
|`.sbx/startup.sh`|Inference API|Every sandbox startup||

## Local Development
```shell
# Build only
docker buildx build sandbox --file sandbox/pi.yaml

# Build and run
sbx rm -f sandbox-pi-sandbox; sbx run ./sandbox
```
