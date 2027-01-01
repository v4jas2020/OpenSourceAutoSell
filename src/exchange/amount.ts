export function parseGameAmount(input: string): bigint {
 const match = /^(\d+)(?:\.(\d{1,9}))?([mb])?$/.exec(input.trim().toLowerCase());
 if (!match) throw new Error('Invalid amount');
 const whole = BigInt(match[1]!); const fraction = match[2] ?? ''; const multiplier = match[3] === 'b' ? 1000000000n : match[3] === 'm' ? 1000000n : 1n;
 const scale = 10n ** BigInt(fraction.length); const numerator = (whole * scale + BigInt(fraction || '0')) * multiplier;
 if (numerator % scale !== 0n || numerator === 0n) throw new Error('Amount must be positive whole units');
 return numerator / scale;
}
