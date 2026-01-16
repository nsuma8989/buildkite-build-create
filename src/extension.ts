import * as vscode from "vscode";
import { triggerBuildCommand } from "./commands/buildCreate"; // renamed file for clarity
import { BuildkiteTreeProvider } from "./views/buildkiteTree";

export function activate(context: vscode.ExtensionContext) {
  // 1️⃣ Register the command from the Command Palette
  context.subscriptions.push(
    vscode.commands.registerCommand(
      "buildkite.buildCreate.trigger", // matches package.json command ID
      () => triggerBuildCommand(context)
    )
  );

  // 2️⃣ Register the Tree View
  const treeProvider = new BuildkiteTreeProvider();
  vscode.window.registerTreeDataProvider(
    "buildkiteBuildTreeView", // matches package.json view ID
    treeProvider
  );

  // 3️⃣ Optional: register a refresh command for the tree view
  context.subscriptions.push(
    vscode.commands.registerCommand(
      "buildkiteBuildTreeView.refresh",
      () => treeProvider.refresh()
    )
  );
}

export function deactivate() {
  // Clean up if needed (currently nothing to clean)
}
