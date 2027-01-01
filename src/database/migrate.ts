import pg from 'pg';
import {readFile} from 'node:fs/promises';
import {loadConfig} from '../config/index.js';
const pool=new pg.Pool({connectionString:loadConfig().DATABASE_URL});
const client=await pool.connect();
try { await client.query('BEGIN'); await client.query('SELECT pg_advisory_xact_lock(183729)'); await client.query('CREATE TABLE IF NOT EXISTS schema_migrations (version text PRIMARY KEY)'); const result=await client.query('SELECT version FROM schema_migrations WHERE version=$1',['001']); if(!result.rowCount){await client.query(await readFile('migrations/001_initial.sql','utf8'));await client.query('INSERT INTO schema_migrations VALUES ($1)',['001']);} await client.query('COMMIT'); } catch {await client.query('ROLLBACK');console.error('Migration failed');process.exitCode=1;} finally {client.release();await pool.end();}
