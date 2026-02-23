# Agent Guide ERD Visualization App

An interactive Entity Relationship Diagram (ERD) visualization tool for understanding the `_agent-guide` AI workflow system structure.

## Features

### 🗺️ Interactive ERD Diagram
- **Visual representation** of folders as entities and files as fields
- **Drag-and-drop** node repositioning - move entities anywhere on the canvas
- **Zoom and pan** - navigate large diagrams easily
- **MiniMap** - overview of the entire diagram for quick navigation
- **Fit-to-view** - automatically fits all nodes in the viewport
- **Default tower layout** - entities arranged top-to-bottom following the agent flow sequence
- **Reset Layout** - restore diagram to default tower arrangement

### 🔗 Relationship Visualization
- **Color-coded edges** by relationship type:
  - 🟢 **Green** - Redirects To
  - 🔵 **Blue** - Reads
  - 🟡 **Yellow** - Writes
  - 🟣 **Purple** - References
  - 🔴 **Red** - Triggers
  - 🔷 **Indigo** - Archives To
  - 🟠 **Orange** - Clears
  - 🩵 **Teal** - Updates
- **Animated edges** for redirect and trigger relationships
- **Arrow markers** showing flow direction
- **Labeled connections** with step numbers

### ✏️ CRUD Operations

#### Entity Management
- **Add Entity** - Create new folder/file entities
- **Edit Entity** - Modify name, type, parent, and fields
- **Delete Entity** - Remove entities (auto-removes related relationships)
- **Add/Remove Fields** - Manage files within folders

#### Relationship Management
- **Add Relationship** - Create connections between entities
- **Edit Relationship** - Modify label, type, source, target, and description
- **Delete Relationship** - Remove connections

### 📊 Flow Sequence Viewer
- **Step-by-step workflow** visualization
- **Toggle panel** showing the agent iteration loop sequence
- **Numbered steps** from entry point to completion

### 💾 Persistence
- **Auto-save indicator** - Shows unsaved changes
- **Save Changes** button - Persists modifications to `data-design.json`
- **Reload** button - Refresh data from file
- **Visual layout storage** - Saves viewport position, zoom level, and node positions
- **Default positions storage** - Stores default tower layout for reset functionality

### 🎨 Visual Customization
- **Field type coloring** - Different colors for entry-points, workflows, configs, etc.
- **Root entity highlighting** - Blue border for root entities
- **Clean light theme** UI

## Data Structure

The app uses `data/data-design.json` to store:

| Section | Description |
|---------|-------------|
| `entities` | Folders and their file fields with positions |
| `relationships` | Connections between entities with types and labels |
| `flowSequence` | Ordered steps of the agent workflow |
| `visualLayout` | Viewport position, zoom, node positions, default positions, and display settings |
| `metadata` | Version, timestamps, and description |

## Tech Stack

- **Next.js 14** - React framework
- **ReactFlow** - Interactive node-based diagrams
- **TailwindCSS** - Styling
- **Lucide React** - Icons
- **TypeScript** - Type safety

## Getting Started

### Prerequisites
- Node.js 20.x
- npm

### Installation

```bash
cd /Users/adamchenwei/www/agentic-guide/_agent-guide/_design/visualization-aid-app
npm install
```

### Run Development Server

```bash
# If using nvm
source ~/.nvm/nvm.sh && nvm use 20 && npm run dev

# Or directly
npm run dev
```

The app runs at **http://localhost:3456**

### Build for Production

```bash
npm run build
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/data` | Fetch current data-design.json |
| PUT | `/api/data` | Update entire data-design.json |
| POST | `/api/data` | Perform CRUD operations (ADD_ENTITY, UPDATE_ENTITY, DELETE_ENTITY, ADD_RELATIONSHIP, UPDATE_RELATIONSHIP, DELETE_RELATIONSHIP) |

## File Structure

```
visualization-aid-app/
├── data/
│   └── data-design.json      # ERD data storage
├── src/
│   ├── app/
│   │   ├── api/data/route.ts # CRUD API
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Main page
│   ├── components/
│   │   └── ERDDiagram.tsx    # Interactive diagram component
│   └── types/
│       └── index.ts          # TypeScript interfaces
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Usage Tips

1. **Click on an entity** to edit its properties in the right panel
2. **Click on a relationship edge** to edit connection details
3. **Drag entities** to rearrange the diagram layout
4. **Use the Flow Sequence button** to see the agent workflow steps
5. **Save frequently** to persist your layout changes
