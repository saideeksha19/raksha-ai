import type { EmergencyMode, EmergencyState } from "./types";

export interface ExternalActionPolicy {
  allowed: boolean;
  reason: string;
}

/**
 * Determines whether a real external action (tel/sms/maps open as user navigation)
 * may be offered as an enabled action. In practice mode, real external emergency
 * actions are blocked and must be simulated in-UI only.
 */
export function getExternalActionPolicy(
  state: EmergencyState,
  opts: { userConfirmed: boolean }
): ExternalActionPolicy {
  if (state.mode === "practice") {
    return {
      allowed: false,
      reason:
        "Practice mode is active: external calls/messages are disabled. Switch to Real mode only for an actual emergency you choose to act on.",
    };
  }
  if (state.phase !== "READY_TO_CONTACT") {
    return {
      allowed: false,
      reason: "Emergency actions are available only after the countdown completes.",
    };
  }
  if (!opts.userConfirmed) {
    return {
      allowed: false,
      reason: "Explicit user confirmation is required before any external emergency action.",
    };
  }
  return { allowed: true, reason: "User-confirmed external action permitted (user-initiated only)." };
}

export function isPracticeMode(mode: EmergencyMode): boolean {
  return mode === "practice";
}

export const GLOBAL_SAFETY_DISCLAIMER =
  "Raksha AI is a preparedness and guidance tool. A website cannot guarantee emergency response or replace local emergency services. In an immediate emergency, contact your local emergency number (e.g. 112 in India) as soon as it is safe to do so.";

export const NO_DISPATCH_CLAIM =
  "This app does not automatically place calls, send SMS, or dispatch emergency services. It cannot confirm that a message was delivered or that help was dispatched.";
