# ClosetCore

A digital wardrobe with AI styling. Take a photo of your clothes and it fills in the details, suggests outfits and works out which colours suit you. One account syncs the website, phone and desktop versions.

- Add an item from a photo: name, category, colour, brand, season and occasion are filled in
- Scan a whole closet or a complete outfit in one picture
- Outfit suggestions from what you own, saved with one tap
- A colour palette from a selfie, for all four seasons
- Free and Pro plans with monthly limits checked on the server, and Stripe subscriptions with a 14-day trial

## Structure

| Folder | What |
|---|---|
| `website/` | Next.js 15 site and dashboard |
| `app/mobile/` | Expo / React Native app for iOS and Android |
| `app/desktop/` | Tauri 2 app for Windows and macOS |
| `app/shared/` | Types, plan limits and palettes used by all three |
| `supabase/` | Database schema, row level security and 10 edge functions |

The AI calls (Llama 4 Scout on Groq) and Stripe only run in the edge functions, so no keys end up in the apps.

## Setup

You need Node 20+, a [Supabase](https://supabase.com) project and a free [Groq](https://console.groq.com/keys) key.

1. In the Supabase SQL editor run `schema.sql`, then `schema-2-ai.sql`, then `schema-3-plans.sql`.
2. Deploy the functions:

   ```
   supabase link --project-ref <your-project>
   supabase secrets set GROQ_API_KEY=<key>
   supabase functions deploy
   ```

3. Create the env files with your project URL and anon key:

   | File | Variables |
   |---|---|
   | `website/.env.local` | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
   | `app/mobile/.env` | `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY` |
   | `app/desktop/.env` | `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` |

Payments are optional. Set `STRIPE_SECRET_KEY`, `STRIPE_PRICE_PRO_MONTHLY` and `STRIPE_WEBHOOK_SECRET` as secrets and point a Stripe webhook at the `stripe-webhook` function. Without them every account is on the free plan.

## Run

```
cd website && npm install && npm run dev        # http://localhost:3000
cd app/mobile && npm install && npx expo start  # open in Expo Go
cd app/desktop && npm install && npm run dev    # or npm run tauri:dev, needs Rust
```

## Status

An older project. The website is the finished part. The phone and desktop apps work in development but were never released.
