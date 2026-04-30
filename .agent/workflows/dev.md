# Development Workflow

## Local Setup
1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Environment Variables**:
   Ensure `.env` contains necessary Firebase and AI API keys.
3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:9002`.

## AI Development
- Use `npm run genkit:dev` to start the Genkit UI for testing AI flows.
- AI flows are defined in `src/ai/`.

## Code Quality
- Run `npm run lint` before committing.
- Ensure all types pass with `npm run typecheck`.
