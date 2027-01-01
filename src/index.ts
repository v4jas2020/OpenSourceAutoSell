import { loadConfig } from './config/index.js';
import pg from 'pg';
import pino from 'pino';
const config = loadConfig();
const logger = pino({level:config.LOG_LEVEL});
const pool = new pg.Pool({connectionString:config.DATABASE_URL});
try { await pool.query('SELECT 1'); logger.info('Database reachable; foundation only. Payouts disabled.'); } catch { logger.error('Database connectivity failed'); process.exitCode=1; } finally { await pool.end(); }
