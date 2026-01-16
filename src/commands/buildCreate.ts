import * as vscode from "vscode";
import { getCurrentBranch } from "../services/git";
import { triggerBuild } from "../services/buildkite";

/**
 * This function is called when the user triggers the "Buildkite Build Create" command.
 * @param context Extension context, used for SecretStorage
 */
export async function triggerBuildCommand(context: vscode.ExtensionContext) {
  try {
    // 1️⃣ Get the current Git branch
    const branch = await getCurrentBranch();
    if (!branch) {
      vscode.window.showErrorMessage("Could not detect the current Git branch.");
      return;
    }

    // 2️⃣ Ask the user for the pipeline slug (default to 'my-pipeline')
    const pipelineSlug = await vscode.window.showInputBox({
      prompt: "Enter Buildkite pipeline slug",
      value: "my-pipeline" // replace with your default pipeline slug
    });
    if (!pipelineSlug) return; // user cancelled

    // 3️⃣ Trigger the build via Buildkite API
    const build = await triggerBuild(context, pipelineSlug, branch);

    // 4️⃣ Show success notification with clickable link
    vscode.window.showInformationMessage(
      `Build triggered: ${build.web_url}`,
      "Open"
    ).then(selection => {
      if (selection === "Open") {
        vscode.env.openExternal(vscode.Uri.parse(build.web_url));
      }
    });

  } catch (err: any) {
    // 5️⃣ Handle errors
    vscode.window.showErrorMessage(`Failed to trigger Buildkite build: ${err.message}`);
    console.error(err);
  }
}
