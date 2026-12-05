<div align="center">

# CollabSpace

### Real-time collaborative code editor and multi-language execution environment — built for instant teamwork in the browser.

<p>
  <a href="https://thecollabspace.co.uk"><strong>🚀 Live Demo: https://thecollabspace.co.uk</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/WebSockets-0F172A?style=for-the-badge&logo=socketdotio&logoColor=white" alt="WebSockets" />
  <img src="https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
  <img src="https://img.shields.io/badge/AWS_EC2-FF9900?style=for-the-badge&logo=amazonaws&logoColor=white" alt="AWS EC2" />
  <img src="https://img.shields.io/badge/GitHub_Actions_CI%2FCD-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="GitHub Actions CI/CD" />
</p>

</div>

---

![CollabSpace Landing Page](<CollabSpace — Create, Learn, and Build Together Live.png>)

---

## Why CollabSpace?

Pair programming, technical interviews, and study sessions shouldn't require accounts, local compilers, or laggy screen shares. **CollabSpace** lets anyone spin up a private room in one click, invite collaborators with a 6-digit code or direct URL, edit code simultaneously in a full Monaco workspace, and execute programs across 6 languages with live shared output.

---

## Editor & Responsive UI

### Instant Room Creation & 6-Digit Invite Entry
Zero sign-up friction—enter a display name to launch a new private workspace or join an active room with a 6-digit code.

![CollabSpace Room Entry](demo-1.png)

### Real-Time Multi-User IDE & Live Execution
Multiple collaborators edit the same workspace simultaneously with live participant presence, synced `stdin` inputs, one-click room code copy, Dark/Light mode toggle, and real-time `stdout` streaming.

![CollabSpace Multi-User Live Coding Session](demo-3.png)

### Clean Workspace & Live Output Console
Full-viewport desktop split layout with Monaco syntax highlighting, dynamic file indicators, and responsive mobile bottom tabs (`Output`, `Input`, `Users & Room`).

![CollabSpace Editor Workspace](demo-2.png)

---

## Core Features

- **Real-Time Multi-User Sync:** Live synchronization of code edits, active language selection, `stdin` inputs, execution status, and participant presence over persistent WebSocket connections (`wss://`).
- **Sandboxed Multi-Language Execution:** Compile and run **JavaScript, Python, C++, Java, Go, and Rust** with custom `stdin` inputs inside isolated, ephemeral Docker containers capped at `256MB` RAM, `1 CPU`, and `100 PIDs`.
- **Zero-Friction 6-Digit Room Invites:** Create private rooms without authentication and share a 6-digit invite code or direct URL (`/:roomId`) with one-click clipboard copy; late joiners automatically receive full current room state.
- **Responsive Desktop & Mobile IDE:** Full-viewport (`100dvh`) split IDE on desktop and an ergonomic mobile layout with automatic minimap toggling, word wrapping, and a tabbed bottom drawer that switches to **Output** on run.
- **Editor-Scoped Dark / Light Mode:** Instant theme switching across the editor UI and Monaco syntax themes (`vs-dark` / `light`), persisted per browser via `localStorage` without altering the landing page.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Monaco Editor (`@monaco-editor/react`), Recoil, React Router v6, Lucide Icons |
| **Backend & Real-Time** | Node.js, Express, `ws` WebSocket Server, Dynamic HTTPS/WSS client protocol resolution |
| **Execution & Data** | Redis 7 (FIFO Job Queue + Pub/Sub Broadcast), Node.js `cluster` (3 parallel worker processes), Docker (isolated per-submission containers) |
| **Monorepo & Tooling** | Turborepo, npm Workspaces (`apps/*`, `packages/*`), ESLint, Prettier, TypeScript 5 |
| **Cloud & DevOps** | AWS EC2 (`t3.micro`, `eu-north-1`), Nginx Reverse Proxy, Let's Encrypt Certbot (TLS/HTTPS/WSS), PM2, GitHub Actions + AWS Systems Manager (SSM) |

---

## System Architecture & Engineering Highlights

### Collaborative Editor Architecture
![Collaborative Editor Architecture](collabspace-architecture.png)

### Asynchronous Code Execution Pipeline
![Code Compilation System Design](system-design.png)

### End-to-End Request & WebSocket Lifecycle

1. **Edge Routing & TLS Termination (Nginx):**
   - `https://thecollabspace.co.uk/` serves the production React SPA from `/var/www/html` with `try_files $uri $uri/ /index.html;` for seamless client-side routing (`/room`, `/:roomId`, `/code/:roomId`).
   - `/api/` proxies REST code submissions to the Express server on `localhost:3000`.
   - `/ws` upgrades encrypted `wss://` connections and proxies them to the WebSocket server on `localhost:5000`.
2. **Real-Time Room Synchronization (`apps/websocket-server`):**
   - Generates unique 6-digit room IDs, tracks room membership, and broadcasts code, input, language, cursor, and button-status events to peers while avoiding echo loops in Monaco.
   - Hydrates newly connected users via a `requestForAllData` → `allData` handshake so joiners immediately see the current code, language, and `stdin`.
3. **Decoupled Async Execution (`apps/express-server` → Redis → `apps/worker`):**
   - `POST /api/submit` enqueues `{ code, language, roomId, submissionId, input }` into the Redis list `"problems"` via `LPUSH`, keeping the HTTP API non-blocking.
   - A 3-process Node.js `cluster` worker consumes jobs with blocking `BRPOP`, writes temporary source/input files, executes the submission inside a fresh resource-limited Docker container (`--rm --memory="256m" --cpus="1.0" --pids-limit 100`), cleans up temp files, and publishes `stdout`/`stderr` to Redis Pub/Sub channel `roomId`.
   - The WebSocket server subscribed to `roomId` streams the result back to connected browsers in real time.

---

## Production Deployment & CI/CD Pipeline

CollabSpace runs in production on **AWS EC2 (`t3.micro`, `eu-north-1`)** behind **Nginx + Certbot HTTPS/WSS** (`https://thecollabspace.co.uk`), with **PM2** managing `express-server`, `websocket-server`, and `worker`, alongside a Dockerized `redis:7` instance.

Every push to `main` triggers an automated, **SSH-less deployment pipeline** via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) using **GitHub Actions + AWS Systems Manager (SSM)**:

- **Serialized Deployments:** A workflow `concurrency` group (`cancel-in-progress: false`) queues overlapping pushes so two builds never contend on the `t3.micro` host.
- **Memory-Safe Builds on 1 GB RAM:** Stops PM2 services briefly before installation/compilation, caps Node heap (`NODE_OPTIONS="--max-old-space-size=512"`), installs deterministically (`npm ci --prefer-offline`), and runs Turborepo sequentially (`--concurrency=1 --force`).
- **Atomic Frontend Sync & Health-Checked Reload:** Verifies `apps/frontend/dist/index.html` exists before syncing to `/var/www/html`, validates config via `nginx -t && systemctl reload nginx`, and restarts/saves all PM2 processes.
- **Observable SSM Execution:** Enforces a 9-minute SSM execution timeout (`executionTimeout: 540`), streams `Status`, `StandardOutputContent`, and `StandardErrorContent` directly into GitHub Actions logs, and fails the job if the deployment status is not `Success`.

---

## Local Development Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) `v18+` and `npm v10+`
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (for Redis and sandboxed code execution)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/manieshgupta/Collabspace.git
cd Collabspace
npm install
```

### 2. Configure Local Frontend Environment
Create `apps/frontend/.env`:
```env
VITE_SERVER_IP=localhost
VITE_EXPRESS_SERVER_URL=http://localhost:3000
VITE_WS_SERVER_URL=ws://localhost:5000
```

### 3. Start Redis & Pre-Pull Execution Images
```bash
docker-compose up -d
```
*(Optional — pre-pull language runtime images so first-time runs are instant)*:
```bash
docker pull node:18 python:3.9 gcc:11 eclipse-temurin:17 golang:1.18 rust:latest
```

### 4. Run All Services via Turborepo
```bash
npm run dev
```

| Service | Local URL | Role |
| :--- | :--- | :--- |
| **Frontend** | `http://localhost:5173` | React + Vite landing page & Monaco editor |
| **Express API** | `http://localhost:3000` | REST `/submit` endpoint → Redis queue |
| **WebSocket Server** | `ws://localhost:5000` | Real-time room sync & Redis Pub/Sub relay |
| **Worker** | Background process | 3-worker Node cluster + Docker sandbox runner |

### Repository Structure
```text
Collabspace/
├── .github/workflows/deploy.yml   # Automated AWS SSM CI/CD pipeline
├── apps/
│   ├── frontend/                  # React 18 + Vite + Tailwind + Monaco Editor
│   ├── express-server/            # Express API — enqueues code execution jobs
│   ├── websocket-server/          # Real-time room sync + Redis Pub/Sub listener
│   └── worker/                    # Node.js cluster worker + Docker execution
├── packages/
│   ├── eslint-config/             # Shared ESLint presets
│   └── typescript-config/         # Shared TypeScript configs
├── docker-compose.yml             # Redis 7 service
└── turbo.json                     # Turborepo task pipeline
```

---

## Author & Links

Built by **Maniesh Gupta**.

- **Live App:** [https://thecollabspace.co.uk](https://thecollabspace.co.uk)
- **GitHub:** [https://github.com/manieshgupta](https://github.com/manieshgupta)
- **Repository:** [https://github.com/manieshgupta/Collabspace](https://github.com/manieshgupta/Collabspace)
- **LinkedIn:** [https://linkedin.com/in/manieshgupta](https://linkedin.com/in/manieshgupta)
- **Portfolio:** [https://manieshgupta.netlify.app/](https://manieshgupta.netlify.app/)
- **Email:** [manieshgupta333@gmail.com](mailto:manieshgupta333@gmail.com)

---

## License

MIT
