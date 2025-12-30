# Agent Development Guidelines

This document provides essential information for AI coding agents working on the `ard-thumbnail-extractor` project.

## Project Overview

- **Name**: ard-thumbnail-extractor
- **Type**: Vite + TypeScript web application
- **Package Manager**: pnpm 10.23.0
- **Build Tool**: Vite (using rolldown-vite@7.2.5 - experimental Rust-based bundler)
- **TypeScript**: ~5.9.3

## Build, Lint, and Test Commands

### Build Commands

```bash
# Start development server with hot module replacement
pnpm dev

# Build for production (TypeScript compile + Vite build)
pnpm build

# Preview production build locally
pnpm preview

# Type-check only (no build output)
tsc --noEmit
```

### Testing

**Status**: No testing framework currently configured.

To run tests once configured:
```bash
# Run all tests
pnpm test

# Run a single test file
pnpm test path/to/test.spec.ts

# Run tests in watch mode
pnpm test --watch
```

### Linting

**Status**: No linting tools currently configured.

TypeScript compiler provides some linting via strict mode. Consider adding ESLint/Prettier if needed.

## Code Style Guidelines

### Formatting

- **Indentation**: 2 spaces (no tabs)
- **Semicolons**: NO semicolons (ASI style)
- **Quotes**: Single quotes for strings, backticks for template literals
- **Line length**: No strict limit, but keep reasonable
- **Trailing commas**: Not strictly enforced, use when it improves diffs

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
// CSS imports (no binding)
import './style.css'

// Asset imports (default import)
import typescriptLogo from './typescript.svg'
import viteLogo from '/vite.svg'  // Public folder uses absolute path

// Module imports (named imports preferred)
import { setupCounter } from './counter.ts'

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
const setCounter = (count: number) => { ... }

// Use let for mutable variables
let counter = 0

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
const setCounter = (count: number) => {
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

**Status**: Currently minimal error handling in codebase.

**Best practices to follow:**
- Use `try/catch` for async operations and external API calls
- Validate user inputs before processing
- Provide meaningful error messages
- Avoid silent failures
- Replace non-null assertions (`!`) with proper null checks in production code

**Example:**
```typescript
// Avoid this (current pattern)
setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)

// Prefer this
const counterElement = document.querySelector<HTMLButtonElement>('#counter')
if (!counterElement) {
  throw new Error('Counter element not found')
}
setupCounter(counterElement)
```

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
export function setupFeature() { ... }
export const CONSTANT = 42

// Avoid default exports for utilities
```

## Notes for Agents

- This is a fresh starter project - infrastructure (tests, linting) needs setup
- Using experimental rolldown-vite bundler (Rust-based, faster than standard Vite)
- No production code yet - feel free to establish patterns as project grows
- Prioritize type safety and code clarity over cleverness
- When in doubt, follow the patterns in existing code
