# CreatorPedia (全球網紅百科全書)

An open, structured encyclopedia and knowledge graph dedicated to global content creators, influencers, and internet personalities. Built with the **Grit Framework** (React + Go), CreatorPedia allows users to explore creator biographies, multi-platform presences, viral milestones, media galleries, and interpersonal relationship networks.

## ✨ Core Features

- **Comprehensive Creator Profiles**: Detailed biographies, nationalities, primary languages, niches/categories, and career status.
- **Multi-Platform Directory**: Aggregated links, handles, and follower metrics across YouTube, TikTok, Instagram, Twitch, X (Twitter), Bilibili, Xiaohongshu, and more.
- **Timeline of Events & Milestones**: Chronological records of viral moments, major collaborations, awards, controversies, and career shifts with source citations.
- **Media & Photo Gallery**: Categorized image archives (portraits, event appearances, historical snapshots) with metadata and attribution.
- **Relationship Graph (Family & Network)**: Bidirectional mapping of interpersonal connections—including spouses/partners, children, parents, siblings, pets, and frequent collaborators.
- **Full-Text & Faceted Search**: Fast filtering by platform, region, category, or relationship connections.

## 🏗️ Tech Stack

This project is built purely on the **Grit Framework**:
- **Frontend**: React, TypeScript, Tailwind CSS (Graph visualization & responsive UI)
- **Backend**: Go (High-concurrency REST/GraphQL API, media processing, and graph traversal)
- **Database**: PostgreSQL (Relational core + recursive CTEs for relationship mapping) / Object Storage (S3-compatible for media assets)

## 🗄️ Core Data Models

To support complex relationship queries and multi-platform tracking, the Go backend structures data around the following core entities:

1. **`Creator` (Node)**
   - `id`, `slug`, `primary_name`, `aliases[]`, `bio`, `birth_date`, `nationality`, `avatar_url`, `status`
2. **`SocialAccount` (1-to-Many with Creator)**
   - `id`, `creator_id`, `platform` (e.g., YouTube, IG, TikTok), `handle`, `profile_url`, `is_verified`, `follower_count`
3. **`MilestoneEvent` (1-to-Many with Creator)**
   - `id`, `creator_id`, `event_date`, `title`, `description`, `category` (Viral, Award, Controversy, Collab), `reference_url`
4. **`MediaAsset` (1-to-Many with Creator)**
   - `id`, `creator_id`, `image_url`, `caption`, `taken_date`, `source_credit`, `tags[]`
5. **`CreatorRelationship` (Graph Edge / Self-Referencing Join)**
   - `id`, `source_creator_id`, `target_creator_id` (nullable if non-public figure), `target_name` (for private family members), `relation_type` (`SPOUSE`, `PARTNER`, `CHILD`, `PARENT`, `SIBLING`, `COLLABORATOR`, `EX_PARTNER`), `start_date`, `end_date`, `notes`

## 📂 Project Structure

```text
creatorpedia/
├── backend/                  # Grit Go Backend
│   ├── cmd/server/           # Application entry point
│   ├── internal/
│   │   ├── handlers/         # HTTP route handlers (Creators, Search, Graph)
│   │   ├── models/           # Go structs & DB schemas
│   │   ├── repository/       # PostgreSQL queries & graph traversal logic
│   │   └── storage/          # S3/Local media upload & image optimization
│   └── migrations/           # SQL schema migrations
├── frontend/                 # Grit React Frontend
│   ├── src/
│   │   ├── components/       # UI components (ProfileCard, Timeline, RelationTree)
│   │   ├── pages/            # Route views (Home, CreatorDetail, Explore, SubmitEdit)
│   │   ├── hooks/            # Custom API & search hooks
│   │   └── types/            # TypeScript interfaces synced with Go models
├── docker-compose.yml        # Local development stack (Go, React, Postgres, MinIO)
└── README.md

```

## 🚀 Getting Started

### Prerequisites

* Go 1.22+
* Node.js 20+ & pnpm
* PostgreSQL 15+

### Local Development

1. **Clone the repository**
```bash
git clone [https://github.com/yourusername/creatorpedia.git](https://github.com/yourusername/creatorpedia.git)
cd creatorpedia

```


2. **Configure Environment Variables**
```bash
cp .env.example .env
# Update DATABASE_URL, STORAGE_BUCKET, and JWT_SECRET in .env

```


3. **Start the Backend (Go)**
```bash
cd backend
go mod download
go run cmd/server/main.go

```


4. **Start the Frontend (React)**
```bash
cd frontend
pnpm install
pnpm dev

```



## 🛡️ Legal & Moderation Considerations

Because this platform aggregates public figures alongside their family members and personal histories:

* **Privacy Guardrails**: Non-public figures (e.g., minor children or private spouses) are stored as plain text attributes rather than public profile nodes unless they maintain a public creator presence.
* **Citation System**: All biographical events and relationship claims require verifiable public URLs (interviews, official social posts, news articles) to prevent defamation and misinformation.
* **DMCA & Takedown Workflow**: Built-in reporting endpoint for copyright holders or subjects to request photo removal or factual corrections.

## 🗺️ Roadmap

* [ ] **Phase 1**: Core CRUD for Creator profiles, Social Accounts, and Photo Galleries.
* [ ] **Phase 2**: Interactive Relationship Tree visualization on the React frontend.
* [ ] **Phase 3**: Community Wiki-style edit proposals with moderator approval queue.
* [ ] **Phase 4**: Automated social handle metadata fetcher & broken link checker in Go.

## 📄 License

MIT License

如果你想進一步細化 PostgreSQL 嘅 Migration SQL 檔案，或者想設計個 Relationship Tree 嘅前端互動介面，隨時話我知！

```
