# AutoSell

Private, modular Minecraft currency exchange for authorized Java and Bedrock players, operated through Discord on a Linux VPS. Planned payout assets: LTC on Litecoin and SOL, USDT and USDC on Solana.

**Development status:** Phases 1 and 2 are merged into main. Phase 3 (Minecraft integration) is not implemented. The current application checks PostgreSQL connectivity and exits. It is not a live exchange and cannot send cryptocurrency.

## Requirements

| Component | Requirement |
| --- | --- |
| VPS | Ubuntu 24.04 LTS or Debian; suggested 4 vCPU, 8 GB RAM, 80 GB SSD initially |
| Software | Git, Node.js 22+, npm, Docker Engine and Compose v2 |
| Database | PostgreSQL 16, supplied by Compose |
| Minecraft (future) | Licensed Java bot account, server address/version, explicit permission to automate, genuine payment and balance message samples |
| Discord (future) | Bot application, guild ID, application ID, authorized operator IDs |
| Blockchain (future) | Dedicated test wallets, Litecoin regtest RPC, Solana devnet RPC, verified token mint configuration |
| Operations | Authorized adult operator, server trading permission, applicable legal and platform compliance, backup and recovery plan |

The VPS sizing is an initial estimate; a full Litecoin node may require substantially more storage. Do not fund wallets or enable live payouts during development.

## 1. Provision a VPS

Choose an Ubuntu 24.04 LTS VPS with SSH key authentication. From your own computer, connect using the account supplied by the provider:

```bash
ssh ubuntu@YOUR_VPS_IP
```

Use a non-root administrative account. If the provider supplies root only, create a sudo-enabled user and configure its SSH key before disabling root login. Keep the existing SSH session open while testing a second login.

```bash
sudo apt update
sudo apt upgrade -y
sudo apt install -y git curl ca-certificates ufw
sudo ufw allow OpenSSH
sudo ufw enable
sudo ufw status
```

If SSH uses a nonstandard port, allow that port before enabling the firewall. No inbound application, database or wallet RPC ports are needed for the current foundation.

Install Docker Engine and the Compose plugin using the official instructions for your distribution:
- Ubuntu: https://docs.docker.com/engine/install/ubuntu/
- Debian: https://docs.docker.com/engine/install/debian/

Install Node.js 22 or a newer supported LTS release using https://nodejs.org/en/download. Verify:

```bash
git --version
node --version
npm --version
docker --version
docker compose version
```

The project scripts assume the current user can access Docker. Follow https://docs.docker.com/engine/install/linux-postinstall/ if needed. Membership of the docker group grants root-equivalent privileges; use a dedicated trusted account or rootless Docker where appropriate.

## 2. Clone and initialize

Grant the VPS read access to this private repository using a dedicated read-only GitHub deploy key or another approved authentication method. See https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys. Never put access tokens in clone URLs.

```bash
git clone git@github.com:v4jas2020/OpenSourceAutoSell.git
cd OpenSourceAutoSell
git switch main
bash scripts/vps-check.sh
npm install
npm run setup
docker compose up -d db
docker compose build
docker compose run --rm app node dist/database/migrate.js
bash scripts/health.sh
```

Expected: setup creates a private .env with a random password, PostgreSQL becomes healthy, and doctor reports configuration, database connectivity and migration tracking checks as PASS. External integrations report SKIP. Existing .env files are preserved. Never regenerate credentials for an existing database volume without a coordinated password change.

To check the application:

```bash
docker compose run --rm app
```

Expected: database connectivity success followed by process exit. This is intentional until the long-running bot is implemented.

## 3. Development and maintenance

```bash
npm run lint
npm run typecheck
npm test
npm run build
docker build .
```

GitHub Actions runs these checks. Check the latest commit's results at https://github.com/v4jas2020/OpenSourceAutoSell/actions. A passing build is not proof of live exchange readiness.

| Command | Purpose |
| --- | --- |
| npm run setup | Initialize configuration without overwriting |
| bash scripts/health.sh | Run diagnostics inside Compose |
| bash scripts/backup.sh | Create a PostgreSQL archive |
| bash scripts/update.sh | Back up, fast-forward and rebuild |
| bash scripts/shutdown.sh | Stop services without deleting volumes |

Keep backups encrypted off-host and test restoration. Do not run docker compose down -v on a database you need. A dependency lockfile and database integration testing remain outstanding.

## 4. Onboard Claude Code, Codex or another coding agent

Use a development checkout, not a production VPS or wallet host. Grant the agent access only to this repository. For local CLI agents, install and authenticate using their official instructions:
- Claude Code: https://code.claude.com/docs/en/quickstart
- Codex: https://developers.openai.com/codex/cli/

Open a terminal in the cloned repository. Start the installed agent with its documented command (typically claude or codex). For cloud coding agents, connect GitHub, select this private repository, and configure a Node.js 22+ development environment. Never supply production secrets.

Copy this initialization prompt into the agent:

```text
You are maintaining AutoSell, a private TypeScript/Node.js Minecraft
currency exchange project. Read README.md, docs/ARCHITECTURE.md,
docs/SECURITY.md, docs/SETUP.md, docs/MINECRAFT.md, package.json,
the source, migrations, tests and CI workflow before editing.

Inspect git status, current branch, latest commits and CI results.
Phases 1 and 2 are merged. Phase 3 is the next development task.
Do not assume documentation for planned integrations is implemented.

Phase 3: implement a modular Minecraft connection using Mineflayer,
Microsoft device-code authentication with a private persistent cache,
bounded reconnects, Java/Bedrock username normalization, and configurable
server-specific balance/payment parsers. Test using synthetic fixtures.
Ask the operator for missing server address, protocol version and genuine
message samples; do not invent formats or request credentials in chat.
Treat chat messages as untrusted. Do not mark a payment verified from
player-controlled text. Suspend verification on disconnect or ambiguity.
Use only an authorized test server. No real payouts or live trading.

Use strict TypeScript, Zod, Pino, PostgreSQL and Vitest. Keep secrets
out of Git and logs. Preserve existing behavior and migrations.
Create a feature branch, make focused commits, update documentation,
generate a dependency lockfile, run lint/typecheck/tests/build and
Docker build. Add integration tests where feasible. Report actual
results and blockers, then open a PR. Do not merge until authorized.
Never bypass failing checks or claim untested functionality works.

Later phases: Discord commands, exchange engine, payment verification,
chain adapters, administration, security/recovery and deployment.
Keep these separate; do not activate production payments.
```

For subsequent sessions, instruct the agent to read the latest README, inspect Git history and CI, and continue the next incomplete phase rather than rebuilding the project.

## Documentation

- [QUICKSTART](docs/QUICKSTART.md)
- [INSTALLATION](docs/INSTALLATION.md)
- [SETUP](docs/SETUP.md)
- [MINECRAFT](docs/MINECRAFT.md)
- [DISCORD](docs/DISCORD.md)
- [LITECOIN](docs/LITECOIN.md)
- [SOLANA](docs/SOLANA.md)
- [DATABASE](docs/DATABASE.md)
- [CONFIGURATION](docs/CONFIGURATION.md)
- [ADMINISTRATION](docs/ADMINISTRATION.md)
- [DEPLOYMENT](docs/DEPLOYMENT.md)
- [TROUBLESHOOTING](docs/TROUBLESHOOTING.md)
- [BACKUP RECOVERY](docs/BACKUP_RECOVERY.md)
- [SECURITY](docs/SECURITY.md)
- [ARCHITECTURE](docs/ARCHITECTURE.md)
