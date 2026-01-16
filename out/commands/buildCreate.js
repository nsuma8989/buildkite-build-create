"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.triggerBuildCommand = triggerBuildCommand;
const vscode = __importStar(require("vscode"));
const git_1 = require("../services/git");
const buildkite_1 = require("../services/buildkite");
/**
 * This function is called when the user triggers the "Buildkite Build Create" command.
 * @param context Extension context, used for SecretStorage
 */
async function triggerBuildCommand(context) {
    try {
        // 1️⃣ Get the current Git branch
        const branch = await (0, git_1.getCurrentBranch)();
        if (!branch) {
            vscode.window.showErrorMessage("Could not detect the current Git branch.");
            return;
        }
        // 2️⃣ Ask the user for the pipeline slug (default to 'my-pipeline')
        const pipelineSlug = await vscode.window.showInputBox({
            prompt: "Enter Buildkite pipeline slug",
            value: "my-pipeline" // replace with your default pipeline slug
        });
        if (!pipelineSlug)
            return; // user cancelled
        // 3️⃣ Trigger the build via Buildkite API
        const build = await (0, buildkite_1.triggerBuild)(context, pipelineSlug, branch);
        // 4️⃣ Show success notification with clickable link
        vscode.window.showInformationMessage(`Build triggered: ${build.web_url}`, "Open").then(selection => {
            if (selection === "Open") {
                vscode.env.openExternal(vscode.Uri.parse(build.web_url));
            }
        });
    }
    catch (err) {
        // 5️⃣ Handle errors
        vscode.window.showErrorMessage(`Failed to trigger Buildkite build: ${err.message}`);
        console.error(err);
    }
}
