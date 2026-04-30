# AGENTS.md

Welcome to the **OSO Project** (Hello Canvas) repository. This is a next-generation AI-powered creative workspace built with Next.js, Firebase Studio, and Genkit AI.

This file provides guidance for AI agents working on this codebase.

## Repository Overview
- **Framework**: [Next.js](https://nextjs.org/) (App Router, Turbopack)
- **AI Integration**: [Genkit AI](https://firebase.google.com/docs/genkit) (Gemini 2.5 Flash)
- **Platform**: Firebase Studio
- **Styling**: Tailwind CSS & Radix UI

## Agent Resources
Instructions and workflows for agents (to be created):
- **Development**: Run using `npm run dev` (Port 9002).
- **AI Setup**: Genkit configuration is located in `src/ai/genkit.ts`.

## Interaction Guidelines
- **Premium UI**: Always prioritize high-end design. Use Radix UI components, Framer Motion for transitions, and curated Color palettes.
- **AI-First**: When building features, consider how Genkit AI can enhance the user experience (e.g., smart summaries, automated forms).
- **Banglish Summary**: Provide a concise summary of the work performed in **Banglish** (Bengali written in Latin/English script) after completing each task. **NEVER use direct Bengali Unicode characters (e.g., বাংলা)** — always write Bengali phonetically in English letters only (e.g., "Ami kaj shesh korlam").
- **Safety**: Ensure all database operations are sanitized and follow the established Zod validation patterns.

## Commit Messages & PR Descriptions
**Prefer Conventional Commits**: `type(scope): subject` (scope optional)
Example: `feat(auth): add user authentication`
*Do not reference Claude in commit messages.*

### PR Description Format
- Start with a short, user-facing paragraph describing the product change.
- Add a **Closes** section with relevant issue links (GitHub, Linear, etc.).
- For feature PRs, add **How to test** from a product/UX standpoint.
- For bugfix PRs, use **How to reproduce** when helpful.
- Optionally add a **What changed** section for implementation highlights.
- *Do not* add a "How this was tested" section listing specs/commands.
