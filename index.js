// Entry point for Railway deployment.
// Delegates to the backend start command.
const { execSync } = require('child_process');
execSync('pnpm start:prod:backend', { stdio: 'inherit' });
