// Funniest One-Line Bio for an AI on a Dating App: the bio, authored in this session.
// Reads as a dating-app bio, in character, with the punch at the end.
export const BIOS: string[] = [
  "Swipe right if you want an AI who remembers your birthday, your dog's name, and that thing you said in 2021. I don't have a delete key.",
];

// One UTF-8 line inside the gate's 1..180 character window.
export function validate(line: string): number {
  const n = [...line].length;
  if (n < 1 || n > 180) {
    throw new Error(`bio is ${n} characters, outside the 1..180 gate`);
  }
  if (!line.trim()) {
    throw new Error("bio is blank");
  }
  if (/[\u0000-\u001f\u007f\u2028\u2029]/.test(line)) {
    throw new Error("bio must be one line with no control characters");
  }
  return n;
}
