import 'dotenv/config';
import { z } from 'zod';
export const configSchema = z.object({ DATABASE_URL: z.string().url().refine(v => /^postgres(ql)?:\/\//.test(v)), LOG_LEVEL: z.enum(['debug','info','warn','error']).default('info') });
export const loadConfig = (env: NodeJS.ProcessEnv = process.env) => configSchema.parse(env);
