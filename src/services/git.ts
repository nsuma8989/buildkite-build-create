import * as vscode from "vscode";

/**
 * Returns the current Git branch name of the first repository.
 */
export async function getCurrentBranch(): Promise<string | undefined> {
  // Get the built-in Git extension
  const gitExtension = vscode.extensions.getExtension("vscode.git")?.exports;
  if (!gitExtension) {
    vscode.window.showErrorMessage("Git extension not found in VS Code.");
    return undefined;
  }

  const gitApi = gitExtension.getAPI(1);
  if (!gitApi.repositories.length) {
    vscode.window.showErrorMessage("No Git repository detected in this workspace.");
    return undefined;
  }

  // Pick the first repository
  const repo = gitApi.repositories[0];

  // Return the current branch name
  return repo.state.HEAD?.name;
}
