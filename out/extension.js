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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const buildCreate_1 = require("./commands/buildCreate"); // renamed file for clarity
const buildkiteTree_1 = require("./views/buildkiteTree");
function activate(context) {
    // 1️⃣ Register the command from the Command Palette
    context.subscriptions.push(vscode.commands.registerCommand("buildkite.buildCreate.trigger", // matches package.json command ID
    () => (0, buildCreate_1.triggerBuildCommand)(context)));
    // 2️⃣ Register the Tree View
    const treeProvider = new buildkiteTree_1.BuildkiteTreeProvider();
    vscode.window.registerTreeDataProvider("buildkiteBuildTreeView", // matches package.json view ID
    treeProvider);
    // 3️⃣ Optional: register a refresh command for the tree view
    context.subscriptions.push(vscode.commands.registerCommand("buildkiteBuildTreeView.refresh", () => treeProvider.refresh()));
}
function deactivate() {
    // Clean up if needed (currently nothing to clean)
}
