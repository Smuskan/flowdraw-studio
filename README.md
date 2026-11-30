# FlowSketch

### Think it through. Draw it out.

FlowSketch is a visual workspace for creating, editing, and saving flowcharts and software-system diagrams. It brings a freeform canvas, reusable component artwork, starter templates, and code-based diagram previews into one browser application.

![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white) ![Java](https://img.shields.io/badge/Java-21-ED8B00?logo=openjdk&logoColor=white) ![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.4-6DB33F?logo=springboot&logoColor=white)

<p align="center">
  <img src="docs/screenshots/home.png" alt="FlowSketch landing page with its animated background, main actions, and flowchart artwork" width="960">
</p>

> The landing page currently shows a **FlowDraw** wordmark; the editor, page title, and project metadata use **FlowSketch**.

## Contents

- [About](#about)
- [Application preview](#application-preview)
- [Features](#features)
- [What makes it different](#what-makes-it-different)
- [Diagram formats](#diagram-formats)
- [Technology](#technology)
- [Get started](#get-started)
- [Project structure](#project-structure)
- [Usage](#usage)
- [Future improvements](#future-improvements)
- [Credits and licensing](#credits-and-licensing)
- [Developer](#developer)

## About

FlowSketch is for people who need to move between an initial sketch and a diagram they can refine, reuse, and keep with a project. Start with a blank canvas or a template, add editable shapes and technical artwork, or work from Mermaid or supported PlantUML text.

The browser canvas is useful for developers, students, analysts, and system designers who want to explore a process or architecture without switching between a code preview and a separate drawing tool. Guest drafts are kept in the browser; signing in enables account-backed diagram storage through the project API.

## Application preview

These are screenshots captured from the running application at a consistent 1440 x 1000 viewport. The templates and diagrams shown are built-in examples.

### Landing page

The home screen introduces the canvas and links to templates and a new diagram.

![FlowSketch landing page](docs/screenshots/home.png)

### Templates

Browse eight starter diagrams across flowcharts, workflows, architecture, system design, databases, and UML.

![Template gallery showing diagram previews](docs/screenshots/templates.png)

### Diagram editor

The canvas editor shows the editable Login & Authentication flow. The component library is available from the editor's left rail.

![Diagram editor showing the Login & Authentication flow](docs/screenshots/diagram-editor.png)

### Mermaid generation

Write Mermaid text, review its rendered preview, and insert the result into the canvas as editable elements.

![Mermaid source editor and generated flowchart preview](docs/screenshots/mermaid-generation.png)

### PlantUML subset

The PlantUML editor includes example sources and a live preview. Its parser converts the supported PlantUML subset to Mermaid before local rendering.

![PlantUML source editor and generated sequence diagram preview](docs/screenshots/diagram-code.png)

## Features

- **Canvas editing:** Add and edit shapes, text, lines, arrows, and connectors. Select, move, resize, group, zoom, undo, and redo canvas elements.
- **Component library:** Search ten categories of colorful technical artwork. Insert an item with a click or drag it onto the canvas; inserted artwork remains editable as an image object.
- **Starter templates:** Open eight diagram templates, then customize them on the canvas.
- **Mermaid workspace:** Edit Mermaid source, render a local preview, save the source, export the preview, or insert it into the canvas.
- **PlantUML subset:** Use the included examples for sequence, activity, class, use case, component, ER, state, and deployment diagrams. Supported syntax is translated to Mermaid for rendering; this is not a complete PlantUML implementation.
- **Prompt-to-diagram endpoint:** The backend has an optional endpoint that requests Mermaid source from an OpenAI API. It requires a privately configured `OPENAI_API_KEY`.
- **Save and recover:** Guest diagrams use browser storage and guest-scoped API records. Signed-in diagrams are associated with the account and stored through the API.
- **Accounts:** Sign up, sign in, and sign out with server-managed sessions. Passwords are stored as BCrypt hashes.
- **Diagram management:** View saved diagrams, search, rename, open, and delete them.
- **Import and export:** Add images to the canvas. Export canvas work as PNG, SVG, editable JSON, or through the browser's print-to-PDF flow. The code workspace can also download Mermaid or PlantUML source.

## What makes it different

### Code and canvas in the same workspace

Mermaid and the supported PlantUML subset can be edited beside a live preview. Inserting the preview converts its SVG shapes, text, and paths into editable canvas elements rather than placing one flattened image. Complex layout and styling are approximated during this conversion.

### Technical artwork is ready to use

The component catalog includes software and cloud architecture, UML, flowcharts, network and infrastructure, databases, technology marks, general shapes, collaboration, and data-processing artwork. It can be searched and used directly in the canvas.

### Drafts have a path to saved diagrams

The app supports guest drafts as well as account-backed storage. Diagram records are scoped to the guest session or signed-in account, and the local H2 database makes the backend straightforward to run for development.

## Diagram formats

| Format | What is supported |
| --- | --- |
| **Mermaid** | Mermaid source is rendered locally with Mermaid. The renderer accepts Mermaid diagram syntax supported by the installed Mermaid version. |
| **PlantUML subset** | The local parser translates supported sequence, activity, class, use-case, ER, state, component, and deployment constructs into Mermaid. The Examples menu contains eight PlantUML samples. Unsupported PlantUML features, directives, or complex syntax may not render as expected. |
| **Canvas diagrams** | Freeform diagrams built from editable canvas shapes, text, connectors, and library artwork. |

The code workspace also includes three Mermaid examples. The supplied conversion check is `node scripts/test-plantuml-examples.cjs`.

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript 5.7, Vite 6 |
| Canvas | `@excalidraw/excalidraw` React canvas engine |
| Diagram code and rendering | Mermaid 12, CodeMirror 6, local PlantUML-subset converter |
| Artwork and icons | FlowSketch-authored SVG artwork, Simple Icons, Lucide React |
| Backend | Java 21, Spring Boot 3.4, Spring Web, Spring Data JPA, Bean Validation |
| Authentication | HTTP sessions and BCrypt password hashing (`spring-security-crypto`) |
| Local database | H2 file database |
| Tests | Spring Boot Test, JUnit, PlantUML example conversion check |

## Get started

### Requirements

- Node.js 20 or newer and npm
- Java 21 or newer
- Maven 3.9 or newer

### Clone and install

Clone the repository from its GitHub URL, then install the frontend dependencies:

```powershell
git clone <repository-url>
cd <repository-folder>
npm install
```

The repository URL is intentionally left as a placeholder because no remote URL is configured in this checkout.

### Configure environment variables

The local API URL is already set in `.env.example`, and the backend has local defaults, so no environment files are required for the normal development flow.

To configure optional prompt-to-diagram generation, copy the backend example and add your own key locally:

```powershell
Copy-Item backend/.env.example backend/.env
```

Set `OPENAI_API_KEY` in `backend/.env`. Do not commit `.env` files or API keys. The backend can also read `SERVER_PORT`, `APP_ALLOWED_ORIGINS`, `OPENAI_MODEL`, and `SESSION_COOKIE_SECURE` from that file or the process environment. The frontend setting `VITE_API_BASE_URL` defaults to `http://127.0.0.1:8080/api`.

### Run frontend and backend together

From the project root:

```powershell
npm run dev
```

The launcher builds the frontend, starts the Spring Boot API, waits for the API, and serves the production frontend preview. By default, the app is at <http://127.0.0.1:4173> and the API is at <http://127.0.0.1:8080>.

### Run services separately

Start the backend in one terminal:

```powershell
cd backend
mvn spring-boot:run
```

From the project root, build and serve the frontend in another terminal:

```powershell
npm run build
npm run preview
```

### Checks

```powershell
npm run build
node scripts/test-plantuml-examples.cjs
```

Run backend integration tests from `backend/`:

```powershell
mvn test
```

The PlantUML script checks the eight included examples and their conversion output. Its optional Mermaid browser-render validation is skipped in plain Node because Mermaid requires a browser DOM.

## Project structure

```text
backend/
  src/main/java/com/flowsketch/api/  Spring API, authentication, and persistence
  src/main/resources/                API and H2 configuration
  src/test/                          Backend integration tests
  .env.example                       Optional AI and server configuration
docs/screenshots/                    Actual application screenshots for this README
public/
  assets/                            Landing-page flowchart artwork
  media/                             Local animated background video
scripts/                             Dev launcher, runtime sync, and example checks
src/
  legacy-runtime/                    Generated editor runtime and supporting chunks
  codeDiagram.ts                     Mermaid examples and PlantUML-subset converter
  CodeDiagramEditor.tsx              Code editor and preview UI
  libraryAssets.ts                   Component catalog and SVG artwork
  libraryElements.ts                 Canvas insertion for library artwork
  svgDiagramImport.ts                SVG-to-editable-canvas conversion
  templates.ts                       Editable starter templates
  main.tsx                           Frontend entry point
  style.css                          Application styles
.env.example                         Frontend API URL
index.html                           Browser title, metadata, and app root
package.json                         Frontend scripts and dependencies
backend/pom.xml                      Maven dependencies and backend build
```

## Usage

1. Open the local app and choose **New diagram** or **Explore templates**.
2. In the editor, draw with the toolbar or open **Library** to search and add component artwork.
3. Open **Code** to choose Mermaid or PlantUML, select an example, edit the source, and review the live preview.
4. Choose **Insert to Canvas** to convert the rendered diagram into editable canvas elements. Review the result because conversion approximates complex layout and style.
5. Save the diagram. Guest drafts remain available in the browser; create an account to save diagrams to the account-backed API.
6. Use **Export** for canvas output, or use the Code workspace controls to download the source, SVG, or PNG preview.
