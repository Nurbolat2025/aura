export const STATES = {
  S0: "neutral",
  S1: "focus",
  S2: "passive_consumption",
  S3: "digital_stagnation",
  S4: "cognitive_fatigue",
  S6: "recovery"
};

export function determineState(ctx) {
  if (ctx.hasMovement) return STATES.S6;
  if (ctx.screenMinutes >= 90) return STATES.S3;
  if (ctx.appType === "social" && ctx.screenMinutes >= 30) return STATES.S2;
  if (ctx.appSwitches >= 10) return STATES.S4;
  if (ctx.appType === "work") return STATES.S1;
  return STATES.S0;
}

export function calculateRisk(state) {
  return {
    neutral: 0.05,
    focus: 0.1,
    passive_consumption: 0.3,
    digital_stagnation: 0.5,
    cognitive_fatigue: 0.6,
    recovery: 0
  }[state] ?? 0;
}

export function decideAction(state, risk) {
  if (state === STATES.S1) return "SILENT";
  if (risk >= 0.5) return "NOTIFY";
  return "SILENT";
}
