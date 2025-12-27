const KEY = "AURA_SOS";

export function canSendSOS(cooldownMin = 10) {
  const last = Number(localStorage.getItem(KEY) || 0);
  return (Date.now() - last) / 60000 >= cooldownMin;
}

export function sendSOS() {
  localStorage.setItem(KEY, Date.now());
  console.warn("SOS SENT");
}
