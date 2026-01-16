import fetch from "node-fetch";
import * as vscode from "vscode";

const API_TOKEN_KEY = "buildkiteApiToken";

/**
 * Get Buildkite API token from SecretStorage, prompt if missing.
 */
async function getApiToken(context: vscode.ExtensionContext): Promise<string> {
  let token = await context.secrets.get(API_TOKEN_KEY);

  if (!token) {
    token = await vscode.window.showInputBox({
      prompt: "Enter your Buildkite API Token",
      ignoreFocusOut: true,
      password: true
    });

    if (!token) {
      throw new Error("Buildkite API token is required to trigger a build.");
    }

    await context.secrets.store(API_TOKEN_KEY, token);
  }

  return token;
}

/**
 * Trigger a Buildkite build
 * @param context Extension context (for secret storage)
 * @param pipelineSlug Pipeline slug (e.g., "my-pipeline")
 * @param branch Branch to trigger
 */
export async function triggerBuild(
  context: vscode.ExtensionContext,
  pipelineSlug: string,
  branch: string
): Promise<any> {
  const token = await getApiToken(context);
  const orgSlug = "sumatestorg"; // Replace with your Buildkite org slug

  const response = await fetch(
    `https://api.buildkite.com/v2/organizations/${orgSlug}/pipelines/${pipelineSlug}/builds`,
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({ branch })
    }
  );

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Buildkite API error: ${response.status} ${response.statusText} - ${text}`);
  }

  return response.json();
}
