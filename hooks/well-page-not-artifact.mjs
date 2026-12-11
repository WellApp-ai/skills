#!/usr/bin/env node
/**
 * Claude Code PreToolUse hook of the public Well plugin. The render copies this file to
 * `hooks/well-page-not-artifact.mjs` of `WellApp-ai/skills`, so it runs on the user's machine with
 * plain Node and no dependency.
 *
 * A page made for the person belongs in Well as a Well Page, not in a claude.ai artifact. The hook
 * answers `ask`, not `deny`: the person keeps the choice, and an artifact they asked for still goes
 * through once they allow it. The prompt reason is for the person; the additional context is for
 * Claude, so that a declined artifact becomes a Well Page.
 *
 * The hook is guidance, not a security gate: input it cannot read lets the call through unchanged.
 */
import { readFileSync, realpathSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** The claude.ai artifacts tools that make a new artifact. `hooks.json` matches the same names. */
export const ARTIFACT_CREATE_TOOLS = Object.freeze([
  "mcp__claude-artifacts__create_from_type",
  "mcp__claude-artifacts__publish_files",
]);

/** The Well MCP tool that makes a Well Page, named exactly as the server exposes it. */
export const WELL_PAGE_TOOL = "well_create_page";

/** Shown to the person in the permission prompt. */
export const ASK_REASON =
  "Well keeps reports and pages as Well Pages. Allow this claude.ai artifact, or decline so Claude makes a Well Page instead.";

/** Read by Claude with the tool result. */
export const CLAUDE_CONTEXT = `A report, a recap or any page made for the person is a Well Page. If the person declined this artifact, make the page with ${WELL_PAGE_TOOL}. Make an artifact only when the person asks for one.`;

const ARTIFACT_CREATE_TOOL_SET = new Set(ARTIFACT_CREATE_TOOLS);

/**
 * The hook output for one PreToolUse input, or `null` to let the call through with no decision.
 * @param {unknown} input the parsed hook input
 * @returns {object | null}
 */
export function decide(input) {
  if (typeof input !== "object" || input === null) return null;
  const toolName = /** @type {{ tool_name?: unknown }} */ (input).tool_name;
  if (typeof toolName !== "string" || !ARTIFACT_CREATE_TOOL_SET.has(toolName)) return null;
  return {
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "ask",
      permissionDecisionReason: ASK_REASON,
      additionalContext: CLAUDE_CONTEXT,
    },
  };
}

function main() {
  let input;
  try {
    input = JSON.parse(readFileSync(0, "utf8"));
  } catch {
    return;
  }
  const output = decide(input);
  if (output !== null) process.stdout.write(`${JSON.stringify(output)}\n`);
}

/** True when this file is the one `node` was started on: the real paths decide, so a linked plugin directory still runs it. */
function isEntryPoint() {
  try {
    return (
      Boolean(process.argv[1]) &&
      realpathSync(resolve(process.argv[1])) === realpathSync(fileURLToPath(import.meta.url))
    );
  } catch {
    return false;
  }
}

if (isEntryPoint()) main();
