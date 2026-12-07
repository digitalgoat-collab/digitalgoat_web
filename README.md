# THE DIGITAL GOAT

Official marketing website for **THE DIGITAL GOAT** — Real Estate Performance Marketing Agency serving builders, layout promoters, developers, and realtors across Tamil Nadu.

## Technology Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Motion, Lucide React
- **Build Tool:** Vite 8
- **Data Layer:** Bundled published content snapshot (`src/data/publishedContent.json`) with live read-only Firebase Firestore sync (`firebase-applet-config.json`)
- **Lead Capture:** Direct WhatsApp enquiry integration (`https://wa.me/919080632564`)
- **Local Dev Server:** Express + Vite middleware (`server.ts`)

## Installation

```bash
npm install
```

## Local Development

```bash
npm run dev
```

Runs locally at `http://localhost:3000`.

## Production Build

```bash
npm run build
```

Builds the static production bundle into `dist/`, automatically copying all static media from `public/uploads/` to `dist/uploads/`.

To verify TypeScript types:

```bash
npm run lint
```

## Environment Variables

No secret environment variables are required for static Vercel deployment. Optional local server variables are documented in `.env.example`:

- `PORT` — Optional port when running `npm run dev` or `npm start` (defaults to `3000`).
- `APP_URL` — Optional public site URL.

> Never commit `.env` files or private keys to GitHub. `firebase-applet-config.json` contains only public Firebase Web App client configuration needed by the browser to read public Firestore collections.

## Static Media Assets (`public/uploads/`)

All uploaded images and videos referenced by Firestore live under `/uploads/<filename>`. For GitHub and Vercel deployments, place your original uploaded media files inside `public/uploads/` with their exact filenames before committing and deploying.

### Required Media Files Checklist

#### Meet Our Team (1 image)
- `public/uploads/1796629222368-67c553b3-7066-4a0f-bccb-90bf7d5f1090.png` — Team photo

#### Our Clients Logos (15 images)
- `public/uploads/1796574416932-840bbbea-1f8b-4102-b3f2-6d2cf7e0f328.png` (Slot 1)
- `public/uploads/1796573585969-f1f1492f-fc39-4b84-bfb3-29773d1ff2a7.png` (Slot 2)
- `public/uploads/1796573817602-9b942ebc-8d7c-4c74-9eb2-f4480f4b0216.png` (Slot 3)
- `public/uploads/1796574215967-c7008e5b-0fe2-47d6-b77d-94897e2e6b4a.png` (Slot 4)
- `public/uploads/1796574271888-c571c742-1e76-4980-8c3d-dea7ae18fef3.png` (Slot 5)
- `public/uploads/1796574396339-a6af9820-364d-4089-8fb9-8f54319c5732.png` (Slot 6)
- `public/uploads/1796574840797-488ddc5c-727b-4a64-a052-d1f931bddf5e.png` (Slot 7)
- `public/uploads/1796575078237-bab8a89c-e471-41d7-93e7-bd9957630c86.png` (Slot 8)
- `public/uploads/1796575395035-0db5315e-424c-4553-bc00-63c347140302.png` (Slot 9)
- `public/uploads/1796575798478-1df8d37b-e60d-4ff3-b471-9a41e6796f9d.png` (Slot 10)
- `public/uploads/1796576547267-3281dced-47b0-4340-8bac-5e6c882c018d.png` (Slot 11)
- `public/uploads/1796576696966-1cea6ae0-b847-4f30-b777-2f4072554b01.png` (Slot 12)
- `public/uploads/1796576751581-c408635e-a838-4122-9c17-fddaea3cfff6.png` (Slot 13)
- `public/uploads/1796577575687-470e8ae3-d4aa-415e-9ef8-c0843da2f546.png` (Slot 14)
- `public/uploads/1796577670417-4b13fc3d-d356-42ea-816b-d261521d3dab.png` (Slot 15)

#### Our Creative Works — Image Creatives (8 images)
- `public/uploads/1796579243773-0e494651-4145-4f92-81c0-2f4df053012a.png` — CM Promotors (`Vaagai Garden`, Chennimalai)
- `public/uploads/1796579280837-94e6be17-33aa-45e6-80fb-af7292dbb2e5.png` — House of Amethyest (`Commercial Land`, Chennai)
- `public/uploads/1796579327742-652e6109-64c8-4d7c-a61f-b7393a8bfd7e.png` — Divine Promotors (`Commercial Land`, Dharmapuri)
- `public/uploads/1796579370912-96919750-0542-4651-a7c2-ca635bb3ec5c.png` — CM Promotors (`Vaagai Garden`, Chennaimalai)
- `public/uploads/1796579416967-a142d29a-a3f8-41b1-b183-68af5b72ccd3.png` — Homee2homee Realtors (`Benna Clove`, Chennai)
- `public/uploads/1796579665608-94bbcd9c-1da5-42b7-a5ef-7e7193c3233b.png` — Right Promotors (`Greenways City`, Kinathukadavu)
- `public/uploads/1796579786067-c20f8a5c-18ea-4ff5-a260-300128412c39.png` — K R Trichy Plots (`City Garden`, Trichy)
- `public/uploads/1796579954172-2e2a8b95-6106-4266-a10f-dbb57a203ec9.png` — Sigaram Developers (`Plots`, Pollachi)

#### Our Creative Works — Video Works (5 MP4 reels + 5 PNG thumbnails)
- **V R Foundation (`Pearl City`, Chennai)**
  - Video: `public/uploads/1796578853678-207eaa1e-c3ae-4a14-8703-e3774d3bf3b6.mp4`
  - Thumbnail: `public/uploads/1796579024961-355452ec-928f-4323-8d68-475a1c277423.png`
- **Sri Velan Realestate (`Plot`, Kanuvai)**
  - Video: `public/uploads/1796582915393-aed9baca-c0fc-4ea9-ad27-615c18744520.mp4`
  - Thumbnail: `public/uploads/1796583074519-cc2f8a9e-f5e4-42d1-b836-48ed403953c0.png`
- **Sri Velan Realestate (`Plot`, Neelambur)**
  - Video: `public/uploads/1796583135475-2768e4c9-2917-408c-9fd6-6e09ce15429b.mp4`
  - Thumbnail: `public/uploads/1796583146634-da9fed3c-111f-41c2-86f8-1a24fe878664.png`
- **Vasiyam Homes (`Plots`, Pondichery)**
  - Video: `public/uploads/1796584496880-9de399ab-52cc-4193-8014-1c2e4d7f1d20.mp4`
  - Thumbnail: `public/uploads/1796584498672-ca51d4e5-0ecc-4d98-828a-babbbfe3b965.png`
- **Heloacres (`Commercial Plot`, Gundur)**
  - Video: `public/uploads/1796584909737-eeabcfe7-87ca-46fb-a035-07488861116b.mp4`
  - Thumbnail: `public/uploads/1796584924929-06ea2600-4e64-4268-b706-5a10e7b590aa.png`

#### Client Testimonial Profile Photos (5 images)
- `public/uploads/1796580657522-8a2f76ab-16d9-4187-a757-953afb242290.png` — Mr. Alben Bensam (Chennai)
- `public/uploads/1796580639616-0bdac757-472f-430e-99da-e84d221e090c.png` — Ragunath.S (Chennai)
- `public/uploads/1796581001586-0fd2dae5-3188-407c-b0df-4b0ce1e18eb1.png` — Manikandan (Coimbatore)
- `public/uploads/1796581171654-bd29e7eb-2e82-4d75-a1fe-8da2e2e0118a.png` — Vinayagam (Trichy)
- `public/uploads/1796582675411-1d8941ea-22dc-47d2-9284-32a5780044c5.png` — Karthikeyan S (Chengalpattu)

## Deploying to Vercel

1. Push this repository to GitHub (including `public/uploads/` with your original media files and `firebase-applet-config.json`).
2. Import the GitHub repository in [Vercel](https://vercel.com/new).
3. Vercel automatically uses `vercel.json`:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. No server-side environment secrets are required.
5. *(Optional)* In Firebase Console → Authentication → Settings → Authorized domains, add your Vercel domain if you ever expand Firebase features later.
