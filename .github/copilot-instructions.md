## Purpose

This file gives concise, actionable guidance for an AI coding agent to be immediately productive in this repository.

## Big picture (what to expect)

- Node.js + Express backend (package.json `main` = `index.js`) — look for `index.js`, `app.js`, or `server.js` as the runtime entry.
- Uses Sequelize as the ORM for a SQL database (`sequelize` dependency).
- JWT-based auth + password hashing (`jsonwebtoken`, `bcrypt`).
- Realtime features via `socket.io`.
- Integrates with Firebase Admin (`firebase-admin`) and makes outbound HTTP calls via `axios`.

These dependencies are the primary proof points for architecture: see `package.json`.

## Immediate developer workflows (commands & checks)

- Dev run (inferred): `npx nodemon index.js` or `node index.js` — `nodemon` is listed as a devDependency.
- Tests: none provided; `package.json` has a placeholder `test` script. Run `npm test` to see placeholder behavior.
- Environment: look for `.env` and `require('dotenv')` usage. Many configs are likely read from `process.env`.

If files are missing, open `index.js` (or the file named by `main` in `package.json`) to confirm and adapt commands.

## Project-specific patterns and what to search for (exact searchable strings)

- Sequelize: search for `new Sequelize(`, `sequelize.define(`, or `require('sequelize')` to find models and DB setup.
- JWT auth: search for `jsonwebtoken`, `jwt`, `Authorization`, or `Bearer ` in headers.
- Password hashing: search for `bcrypt` and `bcrypt.hash` / `bcrypt.compare`.
- Socket.io: search for `require('socket.io')`, `io.on(`, `socket.on(`, or `io.emit(`.
- Firebase Admin: search for `firebase-admin`, `admin.initializeApp(`, or `admin.messaging(`.
- External calls: search for `axios` and `axios.` usages.
- Config: search for `dotenv`, `.env`, and `process.env.` usage.

## Integration points & boundaries to pay attention to

- Database: Sequelize is the main DB boundary — changes to models affect migrations and queries across the app.
- Auth boundary: JWT + bcrypt form the authentication/authorization layer. Look for middleware that checks the token.
- Real-time boundary: `socket.io` connection handlers implement websockets and may bypass HTTP auth — verify token handling on socket connect.
- External services: `firebase-admin` (notifications/identity) and third-party HTTP calls via `axios`.

## Examples of short tasks and where to start

- Add a new API route: edit the entrypoint (`index.js`), add a route under `routes/` (if present), implement handlers in `controllers/`, and update Sequelize models under `models/`.
- Fix auth token validation: search for middleware that inspects `Authorization` headers or `req.user` assignments.
- Add a dev script: update `package.json` `scripts` with `dev: nodemon index.js`.

## Conventions this repo appears to use (inferred from deps and package.json)

- Single-process Node/Express API server.
- Sequelize ORM for relational data modeling.
- Environment variables drive sensitive config (DB creds, JWT secret, Firebase service account).

## What the agent should not assume

- Do not assume tests exist or that a front-end is in this repo. The `test` script is a placeholder.
- Do not modify production secrets — expect `process.env` values in `.env` or CI.

## Helpful quick grep commands (search these exact strings first)

`new Sequelize(`
`require('sequelize')`
`require('dotenv')`
`require('firebase-admin')`
`require('socket.io')`
`jsonwebtoken`
`bcrypt`

---
If you want, I can now:
- open and parse the repository's JavaScript files to replace guessed items with exact file references, or
- add a simple `dev` script to `package.json` (e.g., `dev: nodemon index.js`) and create a short README.dev.

Please tell me which of the above you'd like next or provide the rest of the repo so I can extract precise file references.
