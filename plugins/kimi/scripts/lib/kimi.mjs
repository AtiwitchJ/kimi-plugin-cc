import { binaryAvailable, formatCommandFailure, runCommand } from "./process.mjs";

const BINARY = "kimi";

export function getKimiAvailability(cwd) {
  return binaryAvailable(BINARY, ["--version"], { cwd });
}

export async function getKimiAuthStatus(cwd) {
  const availability = getKimiAvailability(cwd);
  if (!availability.available) {
    return {
      available: false,
      loggedIn: false,
      detail: `Kimi CLI is missing: ${availability.detail}`,
      source: "binary"
    };
  }
  return {
    available: true,
    loggedIn: true,
    detail: "Kimi CLI is available; command execution will surface any provider authentication errors.",
    source: "binary"
  };
}

export function ensureKimiAvailable(cwd) {
  const availability = getKimiAvailability(cwd);
  if (!availability.available) {
    throw new Error(
      `Kimi CLI is not installed or is missing required runtime support (${availability.detail}). Install Kimi and make sure the \`kimi\` binary is on PATH, then rerun /kimi:setup.`
    );
  }
}

export async function runKimi(cwd, options = {}) {
  ensureKimiAvailable(cwd);
  const prompt = String(options.prompt ?? options.defaultPrompt ?? "").trim();
  // --quiet = --print --output-format text --final-message-only; --print always
  // implies --yolo in this CLI, so there is no read-only headless mode to select
  // between task and review here (unlike Qwen below).
  const result = runCommand(BINARY, ["--quiet", "--prompt", prompt], { cwd });
  const failure = result.error
    ? result.error.message
    : result.status === 0
      ? ""
      : formatCommandFailure(result);
  return {
    status: result.error ? 1 : result.status,
    text: result.stdout.trim(),
    stderr: result.stderr.trim(),
    error: failure,
    sessionId: null
  };
}

export async function findLatestResumableSession() {
  return null;
}

export const AGENT_RUNTIME = {
  agent: "kimi",
  displayName: "Kimi",
  cliLabel: "Kimi CLI",
  installHint: "Install Kimi and make sure the `kimi` binary is on PATH.",
  authHint: "Authenticate Kimi with your configured provider, then rerun /kimi:setup.",
  getAvailability: getKimiAvailability,
  getAuthStatus: getKimiAuthStatus,
  ensureAvailable: ensureKimiAvailable,
  run: runKimi
};
