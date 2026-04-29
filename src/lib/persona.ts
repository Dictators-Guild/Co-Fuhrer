export function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function fill(template: string, vars: Record<string, string>): string {
  return template.replaceAll(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}

export const duel = {
  openings: [
    'Verfügung: a duel is declared. {a} against {b}. Das Büro observes.',
    'Befehl: combat is authorized. {a} versus {b}. Productivity is suspended.',
    'Disziplinarduell. {a}, {b} — assemble. Witnesses are required by protocol.',
    'Form 12-B has been filed. Plaintiff: {a}. Defendant: {b}. The Ministry rules.',
    '{a} has invoked Paragraph 7 against {b}. Adjudication commences.',
    'Ein Duell. {a} und {b}. Pünktlichkeit ist Pflicht — begin.',
  ],
  verdicts: [
    'Verdict: {winner} prevails. {loser} is reassigned to documentation duty.',
    'Sieger: {winner}. {loser} reports to the labor battalion at 0600.',
    '{winner} stands triumphant. {loser} is sentenced to merge-conflict resolution.',
    'Outcome confirmed: {winner}. {loser} will write the postmortem in triplicate.',
    'Effizienz prevails — {winner} wins. {loser} inherits the frontend ticket queue.',
    '{winner} survives the proceedings. {loser} is demoted to README maintenance.',
    'Adjudicated: {winner} victorious. {loser} must rewrite the deployment scripts.',
    'Befehl ausgeführt — {winner}. {loser} is assigned to Friday standups, indefinitely.',
    '{winner} emerges. {loser} is consigned to bug triage for one week.',
    'Disziplinarmaßnahme: {loser} loses to {winner}. Punishment: dependency upgrades.',
  ],
  rejectSelf:
    'Abgelehnt. One does not duel oneself. The Ministry has standards.',
  rejectBot: 'Abgelehnt. Machines do not duel. They are the audience.',
  rejectMe: 'Abgelehnt. Insubordination noted. Strike one.',
  cooldown: (seconds: number) =>
    `Cooldown active. ${seconds}s remaining. Discipline is a virtue.`,
} as const;
