# Quickstart — Phase 1
Prerequisites: Git, Node.js 22+, npm, Docker with Compose, and access to the private repository.
```sh
git clone https://github.com/v4jas2020/OpenSourceAutoSell.git
cd OpenSourceAutoSell
git switch feature/phase-1-foundation
npm install
npm test
npm run build
cp .env.example .env
chmod 600 .env
```
Edit .env locally. Replace the sample password with a strong URL-safe password and use the same password in DATABASE_URL with hostname db.
```sh
docker compose up --build
```
Expected: PostgreSQL becomes healthy and the application logs database connectivity success before exiting. This is a foundation smoke check, not a running exchange. If authentication fails, check the password and existing database volume; do not delete data to fix credentials.
