import { initializeEnvironment } from './setup.js';
try { console.log(await initializeEnvironment() ? 'Created private .env configuration.' : 'Existing .env preserved.'); }
catch { console.error('Configuration initialization failed. Check directory permissions.'); process.exitCode=1; }
