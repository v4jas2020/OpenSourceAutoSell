import { randomBytes } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
export function makeEnvironment(password: string): string {
 if (!/^[a-f0-9]{64}$/.test(password)) throw new Error('Invalid generated password');
 return `DATABASE_URL=postgresql://autosell:${password}@db:5432/autosell\nPOSTGRES_PASSWORD=${password}\nLOG_LEVEL=info\n`;
}
export async function initializeEnvironment(path = '.env'): Promise<boolean> {
 try { await writeFile(path, makeEnvironment(randomBytes(32).toString('hex')), {flag:'wx',mode:0o600}); return true; }
 catch (error) { if ((error as NodeJS.ErrnoException).code === 'EEXIST') return false; throw error; }
}
