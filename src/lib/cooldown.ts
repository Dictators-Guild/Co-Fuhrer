const cooldowns = new Map<string, number>();

function key(scope: string, userId: string) {
  return `${scope}:${userId}`;
}

export function getCooldown(scope: string, userId: string): number {
  const expires = cooldowns.get(key(scope, userId));
  if (!expires) return 0;
  const remaining = expires - Date.now();
  return remaining > 0 ? remaining : 0;
}

export function setCooldown(scope: string, userId: string, ms: number): void {
  cooldowns.set(key(scope, userId), Date.now() + ms);
}
