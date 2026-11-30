# FlowSketch architecture

## Product boundary

```mermaid
flowchart LR
  Visitor --> Landing[FlowSketch landing]
  Landing --> Guest[Guest workspace]
  Landing --> Account[Sign up / log in]
  Guest --> Local[Browser draft recovery]
  Account --> Session[HTTP session + BCrypt account]
  Dashboard[React dashboard] --> Templates[Editable template factory]
  Dashboard --> Editor[Editor workspace]
  Editor --> Canvas[Canvas editing engine]
  Editor --> Catalog[Ten bundled visual asset libraries]
  Editor --> Export[PNG / SVG / print-to-PDF / JSON]
  Local --> Sync[Timestamp-aware sync]
  Session --> Sync
  Sync --> API[Spring Boot REST API]
  API --> DiagramRepo[Spring Data JPA]
  DiagramRepo --> H2[(H2 file database)]
```

FlowSketch owns the landing page, account forms, dashboard, metadata, editable templates, component library, autosave, and export actions. The installed React canvas dependency owns native shape rendering and editing, selection, resize and rotate handles, bindings, grouping, history, image handling, zoom/pan, and tool/property controls. FlowSketch owns product navigation, accounts, diagrams, templates, libraries, persistence, and the Code workspace. Required dependency notices are kept in `THIRD_PARTY_NOTICES.md`.

## Frontend state and recovery

- Diagrams and guest drafts use `localStorage` for offline recovery.
- Scene snapshots hold editor elements, the view state needed to reopen the scene, and image files.
- Changes are debounced locally; a `beforeunload` handler flushes the current editor scene.
- A startup session check chooses the available account diagram list or guest-session diagram list.
- Account sync only writes documents owned by the signed-in account. Guest sync only writes unclaimed guest documents.
- Existing server data is kept when its timestamp is newer. Sync never deletes server rows merely because a local draft is missing. User initiated deletes call the delete endpoint explicitly.
- Conflicting guest draft IDs are returned by the claim endpoint and remain local rather than being overwritten.

## Authentication and ownership

`user_accounts` stores a UUID, normalized unique email, display name, BCrypt password hash, and creation timestamp. The password input is capped at 72 UTF-8 bytes to match BCrypt's input limit. Passwords must contain at least 10 characters.

Auth endpoints create an HTTP session. Diagram rows are either owned by an account UUID or linked to the guest session ID. A guest can create and edit diagrams without an account. After signup or login, `POST /api/auth/claim-diagrams` transfers only drafts belonging to that guest session; unknown local drafts may be claimed if their IDs are free. Existing rows belonging to a different session/account are returned as conflicts. Diagram reads, writes, renames, and deletes enforce owner/session scope.

Local frontend and API use different ports, so credentialed CORS allows the configured localhost origins. Set `APP_ALLOWED_ORIGINS` to a comma-separated origin list when deploying. Session cookies are HTTP-only and SameSite=Lax; set `SESSION_COOKIE_SECURE=true` behind HTTPS.

## Database

Spring Data JPA maintains two tables:

### `user_accounts`

| Column | Type | Purpose |
|---|---|---|
| `id` | varchar primary key | Account UUID |
| `email` | varchar(254), unique | Normalized login email |
| `display_name` | varchar(80) | Profile name |
| `password_hash` | varchar(100) | BCrypt hash, never plaintext |
| `created_at` | timestamp | Account creation time |

### `diagrams`

| Column | Type | Purpose |
|---|---|---|
| `id` | varchar primary key | Diagram UUID |
| `title` | varchar(180) | Diagram name |
| `document_json` | CLOB | Scene and favorites JSON |
| `owner_id` | varchar(36), nullable | Account owner, null for guest drafts |
| `guest_session_id` | varchar(64), nullable | Guest session owner |
| `created_at` | timestamp | Creation time |
| `updated_at` | timestamp | Last update time |

H2 file mode persists records in `backend/data/flowsketch`.

## Built-in libraries

The catalog and SVG artwork are bundled in `src/libraryAssets.ts`; its ten tabs are Software Architecture, Cloud Architecture, UML, Flowchart, Network & Infrastructure, Database, Technology Logos, General Shapes, Users & Collaboration, and Data Processing. Cards display a rendered full-colour preview, name, and category. Shared search filters the active tab. Click insertion and drag/drop create independent editable image objects with embedded SVG file data; artwork moves, scales, rotates, duplicates, deletes, and travels with scene save/import/export. Generic component drawings and simplified brand marks are FlowSketch-authored SVG artwork, not official vendor icon-pack files. See `THIRD_PARTY_NOTICES.md` for brand-asset terms and references.

## API surface

All endpoints use `http://127.0.0.1:8080` in the local app. JSON session requests use credentials.

- `POST /api/auth/signup` — create an account and start a session.
- `POST /api/auth/login` — authenticate and start a session.
- `GET /api/auth/me` — current account state.
- `POST /api/auth/logout` — invalidate the current session.
- `POST /api/auth/claim-diagrams` — transfer guest/local drafts; returns `claimedIds` and `conflictIds`.
- `GET /api/diagrams` — list only the current owner/session's diagrams.
- `POST /api/diagrams` — create a diagram.
- `GET /api/diagrams/{id}` — get a diagram within owner/session scope.
- `PUT /api/diagrams/{id}` — update title and document.
- `PATCH /api/diagrams/{id}/name` — rename.
- `DELETE /api/diagrams/{id}` — delete explicitly.

Titles are required and limited to 180 characters. Diagram document strings must parse as JSON objects. Unknown and unauthorized diagram IDs both return 404.

## Landing media and motion

`public/media/spiral-zig-zag-background.mp4` supplies the existing motion background on the landing and account experience. The CSS fallback remains available when video playback is unavailable. The animated button carries its required attribution in the implementation.

## Current limitations

- No cross-device concurrent edit merge, password reset, email verification, team membership, or public sharing.
- Guest API rows are session scoped; local browser storage remains the recovery source after the browser session ends.
- Native PDF output delegates to the browser print-to-PDF flow.

