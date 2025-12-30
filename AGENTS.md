# Agent Development Guidelines

This document provides essential information for AI coding agents working on the `ard-thumbnail-extractor` project.

## Project Overview

- **Name**: ard-thumbnail-extractor
- **Type**: Full-stack web application (Vite frontend + Hono backend)
- **Package Manager**: pnpm 10.23.0
- **Build Tool**: Vite (using rolldown-vite@7.2.5 - experimental Rust-based bundler)
- **TypeScript**: ~5.9.3
- **Backend**: Hono web framework with @hono/node-server
- **Dev Server**: tsx watch for backend hot reload

## Build, Lint, and Test Commands

### Development

```bash
# Start both frontend and backend in parallel
pnpm dev

# Start only frontend (Vite dev server on port 5173)
pnpm dev:vite

# Start only backend (Hono server on port 3000)
pnpm dev:server
```

### Build Commands

```bash
# Build for production (TypeScript compile + Vite build)
pnpm build

# Preview production build locally
pnpm preview

# Type-check only (no build output)
tsc --noEmit
```

### Linting

```bash
# Run ESLint with auto-fix (uses @antfu/eslint-config)
pnpm lint
```

ESLint is configured with:
- @antfu/eslint-config preset
- Formatters enabled
- Tab indentation
- Single quotes
- No semicolons

### Testing

**Status**: No testing framework currently configured.

When tests are added, use a framework like Vitest (recommended for Vite projects).

## Code Style Guidelines

### Formatting

- **Indentation**: Tabs (enforced by ESLint)
- **Semicolons**: NO semicolons (enforced by ESLint)
- **Quotes**: Single quotes for strings, backticks for template literals
- **Line length**: No strict limit, but keep reasonable (~100-120 chars)
- **Trailing commas**: ES5 style (multiline objects/arrays)

### Naming Conventions

- **Variables/Functions**: camelCase (`setupCounter`, `counter`, `viteLogo`)
- **Types/Interfaces**: PascalCase (`HTMLButtonElement`, `HTMLDivElement`)
- **Constants**: camelCase (not SCREAMING_CASE unless truly constant)
- **Files**: kebab-case for multi-word files, camelCase for single-word (`counter.ts`, `main.ts`)

### Import Organization

**Order of imports:**

1. CSS imports (side-effect imports)
2. Asset imports (SVG, images, fonts)
3. External library imports (when added)
4. Local module imports

**Import style:**

```typescript
// Module imports (named imports preferred)
import { setupCounter } from './counter.ts'

// Asset imports (default import)
import typescriptLogo from './typescript.svg'
// CSS imports (no binding)
import './style.css'

import viteLogo from '/vite.svg' // Public folder uses absolute path

// Always include .ts extension for TypeScript files (tsconfig allows this)
```

**Key rules:**

- Use named imports over default imports for modules
- Include `.ts` extension in imports (enabled by `allowImportingTsExtensions`)
- Use relative paths (`./`, `../`) for src directory
- Use absolute paths (`/`) for public directory assets
- Group related imports together
- No wildcard imports unless necessary

### TypeScript Style

**Type annotations:**

- Always annotate function parameters: `function setup(element: HTMLButtonElement)`
- Return types can be inferred for simple functions
- Use type assertions for DOM queries: `document.querySelector<HTMLDivElement>('#app')`
- Use non-null assertion (`!`) only when certain element exists

**Type safety:**

- Enable all strict mode checks (already configured)
- No `any` types - use `unknown` if type is truly unknown
- No type assertions unless absolutely necessary
- Prefer interfaces over type aliases for object shapes

**Modern TypeScript features:**

```typescript
// Use const for immutable bindings
function setCounter(count: number) {}

// Use let for mutable variables
const counter = 0

// Template literals for string interpolation
element.innerHTML = `count is ${counter}`

// Arrow functions for callbacks
element.addEventListener('click', () => setCounter(counter + 1))
```

### Function Declarations

**Exported functions:**

```typescript
export function setupCounter(element: HTMLButtonElement) {
	// ...
}
```

**Internal functions:**

```typescript
function setCounter(count: number) {
	// Arrow function for internal utilities
}
```

**Async functions:**

```typescript
async function fetchData(url: string): Promise<Data> {
	// Explicit Promise return type for async functions
}
```

### Error Handling

**Current patterns in codebase:**

```typescript
// Try/catch for async operations
try {
	const response = await fetch(url)
	if (!response.ok) {
		throw new Error('Failed to fetch webpage')
	}
	// Process response...
}
catch (error) {
	errorMessage.textContent = error instanceof Error ? error.message : 'Invalid URL'
}
```

**Best practices:**

- Always use `try/catch` for async operations and external API calls
- Validate inputs early (check for empty strings, null values)
- Provide user-friendly error messages
- Use type guards: `error instanceof Error` before accessing `.message`
- Non-null assertions (`!`) acceptable for DOM queries when element is guaranteed to exist
- Return proper HTTP status codes in backend responses (400, 404, 500)

### File Organization

- Keep files small and focused (single responsibility)
- One main export per file
- Utility functions can share a file if tightly related
- No barrel files (`index.ts`) unless needed for public API
- Place types/interfaces in same file as implementation (for now)

## TypeScript Configuration

The project uses strict TypeScript configuration optimized for Vite:

- **Target**: ES2022
- **Module**: ESNext with bundler resolution
- **Strict mode**: Enabled (all strict checks active)
- **Additional linting**:
  - `noUnusedLocals: true` - No unused variables
  - `noUnusedParameters: true` - No unused function parameters
  - `noFallthroughCasesInSwitch: true` - Explicit fallthrough required
  - `verbatimModuleSyntax: true` - Preserve import/export syntax
  - `noUncheckedSideEffectImports: true` - Enforce side-effect import syntax
- **No emit**: Vite handles compilation, TypeScript only type-checks

## Git Workflow

- Commit messages: Use conventional commits format when possible
- Keep commits atomic and focused
- No force-push to main/master branch
- No committing node_modules, build artifacts, or .env files

## AI Assistant Configuration

**Status**: No custom Cursor rules or GitHub Copilot instructions configured.

This AGENTS.md file serves as the primary guidance for AI coding agents.

## Common Patterns

**DOM Manipulation:**

```typescript
// Query with type assertion
const app = document.querySelector<HTMLDivElement>('#app')

// Set innerHTML with template literals
app.innerHTML = `
  <div>
    <h1>Title</h1>
  </div>
`
```

**Event Listeners:**

```typescript
element.addEventListener('click', () => {
	// Handle click
})
```

**Module Exports:**

```typescript
// Named exports
export function setupFeature() {}
export const CONSTANT = 42

// Avoid default exports for utilities
```

## Backend Architecture

### Hono Server (server/index.ts)

- Port: 3000
- CORS enabled for frontend development
- Endpoint: `POST /api/extract-thumbnail` - Extracts thumbnail URLs from ARD Mediathek pages

**Pattern for API routes:**

```typescript
app.post('/api/endpoint', async (c) => {
	try {
		const { param } = await c.req.json()
		// Validate input
		if (!param) {
			return c.json({ error: 'Param is required' }, 400)
		}
		// Process and return
		return c.json({ result: data })
	}
	catch (error) {
		return c.json({ error: error instanceof Error ? error.message : 'Error message' }, 500)
	}
})
```

## Notes for Agents

- This is an active project with production code
- Using experimental rolldown-vite bundler (Rust-based, faster than standard Vite)
- Frontend fetches backend API at http://localhost:3000
- Prioritize type safety and code clarity over cleverness
- When in doubt, follow the patterns in existing code
