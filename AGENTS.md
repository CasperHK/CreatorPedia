# AGENTS.md — AI Coding Agent Guidelines for CreatorPedia

This document provides architectural context, coding conventions, domain rules, and operational guardrails for AI coding agents working on **CreatorPedia**.

---

## 1. Project Overview & Architecture

**CreatorPedia** is a structured encyclopedia and relationship knowledge graph for global content creators, influencers, and internet personalities.

- **Architecture**: Full-stack **Grit Framework** (`React` + `Go`).
- **Database**: PostgreSQL (primary relational store + recursive CTEs for graph traversal).
- **Object Storage**: S3-compatible storage (MinIO in dev, S3/R2 in prod) for creator avatars and media galleries.
- **Core Domain Entities**:
  - `Creator`: Public profile node (`slug`, `primary_name`, `aliases[]`, `bio`, `birth_date`, `nationality`, `status`).
  - `SocialAccount`: Platform accounts (`YouTube`, `TikTok`, `Instagram`, `Twitch`, `X`, `Bilibili`, `Xiaohongshu`, etc.) linked 1-to-many with `Creator`.
  - `MilestoneEvent`: Chronological timeline entries (`Viral`, `Award`, `Controversy`, `Collab`) requiring source citations.
  - `MediaAsset`: Categorized photo records with `source_credit` and attribution metadata.
  - `CreatorRelationship`: Directed/bidirectional edges (`SPOUSE`, `PARTNER`, `CHILD`, `PARENT`, `SIBLING`, `COLLABORATOR`, `EX_PARTNER`).

---

## 2. Repository Structure & File Boundaries

```text
creatorpedia/
├── backend/                  # Go backend (Grit)
│   ├── cmd/server/           # Entry point (main.go)
│   ├── internal/
│   │   ├── handlers/         # HTTP handlers (request parsing, validation, response formatting)
│   │   ├── models/           # Go structs, DB models, DTOs
│   │   ├── repository/       # SQL queries, transactions, graph traversal (CTEs)
│   │   └── storage/          # S3/MinIO upload & image processing
│   └── migrations/           # Sequential SQL migration files (up/down)
├── frontend/                 # React + TypeScript frontend (Grit)
│   └── src/
│       ├── components/       # Reusable UI (ProfileCard, Timeline, RelationTree)
│       ├── pages/            # Route-level views
│       ├── hooks/            # Data fetching & state hooks
│       └── types/            # TypeScript interfaces (MUST mirror backend DTOs)
└── docker-compose.yml

```

### Strict Layering Rules

* **Backend**: Never write raw SQL inside `handlers/`. All database operations belong in `repository/`. Keep business validation in service/handler layers cleanly separated from persistence.
* **Frontend**: Never hardcode API base URLs; use environment variables (`VITE_API_URL` or configured proxy). Keep TypeScript interfaces in `src/types/` strictly synchronized with Go JSON structs.

---

## 3. Critical Domain & Privacy Invariants

When modifying schemas, APIs, or UI components, **never violate these domain rules**:

1. **Public vs. Non-Public Figures in Relationships**:
* A relationship edge (`CreatorRelationship`) may link two public creators (`source_creator_id` -> `target_creator_id`) OR a public creator to a private individual (e.g., non-public spouse, minor child).
* When `target_creator_id` is `NULL`, `target_name` MUST be populated, and the frontend MUST render it as plain text—**never** generate a clickable profile route or empty creator stub for non-public individuals.


2. **Mandatory Citations on Claims**:
* Any endpoint or form creating/updating `MilestoneEvent` or `CreatorRelationship` records must validate that `reference_url` (or source attribution) is present and formatted as a valid HTTP/HTTPS URL.


3. **Media Copyright & Attribution**:
* `MediaAsset` records must always preserve `source_credit`. Never strip attribution fields during DTO mapping or image upload workflows.


4. **Slug Stability**:
* `Creator.slug` is used for canonical URLs. If `primary_name` changes, do not silently overwrite `slug` without maintaining redirect history or explicit admin confirmation.



---

## 4. Coding Conventions & Tooling

### Go (Backend)

* **Formatting & Linting**: Run `gofmt -s -w .` and `go vet ./...` before completing any backend task.
* **Error Handling**: Always wrap errors with context using `fmt.Errorf("context: %w", err)`. Never ignore returned errors (`_ = ...`) in production paths.
* **Database Queries**:
* Use parameterized queries (`$1, $2, ...`) exclusively—never interpolate user strings into SQL.
* Use PostgreSQL `WITH RECURSIVE` CTEs in `repository/` when querying multi-hop family/collaborator trees, and always enforce a maximum recursion depth (`depth <= 4`) to prevent cyclic graph infinite loops.


* **Migrations**: Never edit an already-applied migration file in `backend/migrations/`. Always create a new timestamped/sequential migration pair.

### TypeScript / React (Frontend)

* **Package Manager**: Use `pnpm` exclusively (`pnpm install`, `pnpm dev`, `pnpm build`). Do not generate `package-lock.json` or `yarn.lock`.
* **Type Safety**: Avoid `any`. Define explicit interfaces in `src/types/` for API responses, graph nodes/edges, and form payloads.
* **Graph & Tree Components**: When rendering `RelationTree`, gracefully handle missing avatars, `NULL` `target_creator_id` nodes, and bidirectional duplicate edges.

---

## 5. Development & Verification Workflow

Before finishing any task, verify your changes against the local environment:

1. **Database Migrations**: Ensure new migrations apply cleanly against PostgreSQL (`docker-compose up -d postgres`).
2. **Backend Build & Tests**:
```bash
cd backend
go test ./...
go build ./cmd/server

```


3. **Frontend Typecheck & Build**:
```bash
cd frontend
pnpm tsc --noEmit
pnpm build

```


4. **API Contract Sync**: If you add or rename any JSON tag in `backend/internal/models/`, immediately update the corresponding type in `frontend/src/types/` in the same commit/turn.

---

## 6. Security & Safety Guardrails

* **No Secrets in Code**: Never commit `.env` files, S3 keys, or JWT secrets. Update `.env.example` whenever new environment variables are introduced.
* **SSRF & URL Validation**: When implementing social handle fetchers or oEmbed/metadata previewers in Go, block private/loopback IP ranges (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.169.254`, `192.168.0.0/16`) and enforce strict request timeouts (`<= 10s`).
* **Takedown / Soft-Delete Support**: Prefer soft-deletion (`deleted_at` timestamp) or moderation status flags (`HIDDEN`, `PENDING_REVIEW`, `PUBLISHED`) over hard `DELETE` queries on `Creator` and `MediaAsset` tables so DMCA/privacy takedowns remain auditable.
