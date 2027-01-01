import { it, expect } from 'vitest';
import { mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { initializeEnvironment, makeEnvironment } from '../src/config/setup.js';
it('creates a private environment without overwriting it',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'autosell-'));
 try { const path=join(dir,'.env'); expect(await initializeEnvironment(path)).toBe(true); const original=await readFile(path,'utf8'); expect(original).toMatch(/POSTGRES_PASSWORD=[a-f0-9]{64}/); expect((await stat(path)).mode & 0o077).toBe(0); expect(await initializeEnvironment(path)).toBe(false); expect(await readFile(path,'utf8')).toBe(original); } finally {await rm(dir,{recursive:true,force:true});}
});
it('rejects invalid password input',()=>expect(()=>makeEnvironment('bad')).toThrow());
