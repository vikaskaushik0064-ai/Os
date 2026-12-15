# Blyque OS Website

Apple / iOS-inspired marketing site for Blyque OS. React 19 + TypeScript + Vite.

## Run

    npm install
    npm run dev       # local dev server
    npm run build     # production build in dist/

## Edit content

All text, features, bento cards and specs live in `src/content.ts`.
Design tokens and the phone mockup styles are in `src/styles.css`.
The phone mockup scales from one CSS variable (`--pw`, device width).

## Notes

- The early-access form in `src/components/Cta.tsx` only validates and shows a thank-you message.
  Connect it to your backend (e.g. a Supabase insert) where the comment says so.
- Spec rows and claims are placeholders based on your current Phase 1/2 work; adjust to match reality.
