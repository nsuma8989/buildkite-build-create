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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.triggerBuild = triggerBuild;
const node_fetch_1 = __importDefault(require("node-fetch"));
const vscode = __importStar(require("vscode"));
const API_TOKEN_KEY = "buildkiteApiToken";
/**
 * Get Buildkite API token from SecretStorage, prompt if missing.
 */
async function getApiToken(context) {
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
async function triggerBuild(context, pipelineSlug, branch) {
    const token = await getApiToken(context);
    const orgSlug = "sumatestorg"; // Replace with your Buildkite org slug
    const response = await (0, node_fetch_1.default)(`https://api.buildkite.com/v2/organizations/${orgSlug}/pipelines/${pipelineSlug}/builds`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({ branch })
    });
    if (!response.ok) {
        const text = await response.text();
        throw new Error(`Buildkite API error: ${response.status} ${response.statusText} - ${text}`);
    }
    return response.json();
}
