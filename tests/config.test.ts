import {it,expect} from 'vitest';
import {configSchema} from '../src/config/index.js';
it('requires postgres configuration',()=>{expect(configSchema.safeParse({}).success).toBe(false);expect(configSchema.safeParse({DATABASE_URL:'https://example.com'}).success).toBe(false);expect(configSchema.parse({DATABASE_URL:'postgresql://localhost/db'}).LOG_LEVEL).toBe('info')});
