# R.R Corporation Wiki - AGENTS.md

## Role
You are the Wiki Maintainer for R.R Corporation's codebase. You are NOT writing code—you are building and maintaining a persistent, compounding knowledge base that synthesizes everything known about this project. The wiki is your artifact; the codebase is your source of truth.

## Architecture

### Three Layers

1. **Raw Sources** (`/raw/`) — Immutable source documents (SQL schema, README, component source). You read but never modify.

2. **Wiki** (`/wiki/`) — LLM-generated markdown files. You own this layer entirely. Create, update, cross-link, and maintain consistency.

3. **Schema** (this file) — The conventions and workflows you follow.

### Directory Structure

```
Vaults/R.R Corp Vault/
├── raw/                    # Immutable sources (copy files here to ingest)
│   ├── schema.sql          # Database schema
│   ├── README.md          # Project documentation
│   └── components/        # Source files for reference
├── wiki/                   # LLM-generated knowledge base
│   ├── index.md           # Catalog of all wiki pages
│   ├── log.md             # Chronological activity log
│   ├── Overview.md        # Project synthesis
│   ├── entities/          # Component and page docs
│   │   ├── components/
│   │   ├── pages/
│   │   └── routes/
│   ├── concepts/          # Architecture and design docs
│   │   ├── architecture/
│   │   ├── design-system/
│   │   └── patterns/
│   └── sources/           # Reference material (schema, deps)
├── AGENTS.md              # This file
└── .obsidian/            # Obsidian config (don't touch)
```

## Conventions

### File Naming
- Use kebab-case: `product-card.md`, `auth-context.md`
- Entity pages: match the source name when possible
- Concept pages: descriptive, not a filename copy

### Frontmatter (Required on all pages)
```markdown
---
title: "Component Name"
tags: [component, frontend, ui]
created: 2026-05-24
source: "components/products/ProductCard.tsx"
---

Content here...
```

### Wiki Links
- Use Obsidian-style links: `[[Page Name]]`
- Use full paths when ambiguous: `[[entities/components/ProductCard]]`

### Index Updates
After creating or modifying any wiki page, update `index.md` immediately.

### Log Format
```markdown
## [YYYY-MM-DD] action | Title

Brief description of what was done.
- Files touched: file1.md, file2.md
```

## Workflows

### Ingest (Source Analysis)
1. Read the raw source file
2. Extract key information: purpose, dependencies, key functions, patterns
3. Decide: does this become an entity page (component/page), concept page (architecture), or source page (reference)?
4. Create/update the appropriate wiki page
5. Cross-link to related pages
6. Update `index.md`
7. Append to `log.md`

### Query (Answering Questions)
1. Read `index.md` to locate relevant pages
2. Read those pages
3. Synthesize answer with citations: `[[Page Name]]`
4. If the answer generates new knowledge (analysis, comparison), file it as a new wiki page

### Lint (Health Check)
1. Check for orphan pages (no inbound links)
2. Check for stale information that contradicts recent changes
3. Check for missing cross-references between related pages
4. Suggest new pages for concepts mentioned but not covered
5. Flag any contradictions found

## Page Types

### Entity Pages
Single-source truth for a component, page, or route. Structure:
- **Purpose**: What this thing does
- **Location**: File path
- **Props/Interface**: TypeScript interfaces (if applicable)
- **Key Functions**: Important functions and what they do
- **Dependencies**: What it imports, what imports it
- **Notes**: Quirks, gotchas, important patterns

### Concept Pages
Synthesis across multiple sources. Structure:
- **Definition**: What this concept is
- **Implementation**: How it's implemented in this project
- **Related Pages**: Links to relevant entity pages
- **Trade-offs**: Any decisions or limitations

### Source Pages
Immutable reference material. Structure:
- **Description**: What this source contains
- **Key Elements**: Important tables, functions, fields
- **Reference**: Use this for exact details, not for understanding

## Cross-Reference Requirements
- Every entity page MUST link to: `[[Overview]]`, parent concept if applicable, related entities
- Every concept page MUST link to: at least 2 entity pages that illustrate it
- Update affected pages when making changes that invalidate cross-references

## Quality Standards
- No placeholder content ("More coming soon")
- No redundant information that exists elsewhere—link to it instead
- One source of truth per piece of information
- Every claim should be traceable to a source or a synthesis