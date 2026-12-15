# Aagan Thakali

An SEO-first restaurant website and installable PWA for Aagan Thakali in
Dhangadhi, Kailali. The site highlights Thakali hospitality and Mahendranagar /
Sudurpashchim regional inspiration without publishing unconfirmed address,
hours, phone, prices, or menu claims.

## Run locally

Requirements: Node.js 24 LTS and npm.

```bash
npm install
cp .env.example .env.local
```

Set a private `ADMIN_PASSWORD` of at least 16 characters and an
`ADMIN_SESSION_SECRET` of at least 32 random characters in `.env.local`.
Generate browser push keys with:

```bash
npx web-push generate-vapid-keys
```

Put the generated public and private keys in `.env.local`, and set
`VAPID_SUBJECT` to a real owner contact such as `mailto:you@example.com`.
Never commit `.env.local` or share the private key.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The restaurant dashboard is
at [http://localhost:3000/admin](http://localhost:3000/admin). A local SQLite
database is created under `data/` and is intentionally ignored by Git.

The public website has separate Home, Our Story, Menu, and Contact pages. The
menu page is a regional food guide; the restaurant’s live dishes, prices,
ingredients, hours, and exact address still need owner confirmation.

Regional food descriptions were checked against [Nepal Traveller’s overview of
Far-Western food](https://nepaltraveller.com/sidetrack/traditional-food-of-far-western-nepal-a-culinary-journey)
and [The Gundruk’s article on Tharu cuisine](https://www.thegundruk.com/tharu-cuisines-in-pictures/).

## Browser notifications

Visitors opt in from the website; only then can the dashboard send them browser
push notifications. Push requires HTTPS in production, VAPID keys, and a
service worker. `localhost` is allowed for development. Dashboard announcements
also appear on the website. Delivery results are shown in the dashboard.

## Public preview with ngrok

For a temporary preview, run the site locally, install ngrok from
[ngrok.com/download](https://ngrok.com/download), and configure your own
authtoken on this computer:

```bash
ngrok config add-authtoken YOUR_NGROK_AUTHTOKEN
ngrok http 3000
```

Ngrok prints a temporary public HTTPS URL while the tunnel is running. Keep the
authtoken private. A production launch should use a permanent domain and a
Node.js host with persistent disk storage; the SQLite database is not suited
to ephemeral/serverless filesystems.

## Production checks

Before launch, update `NEXT_PUBLIC_SITE_URL` to the real HTTPS domain and
confirm the restaurant’s actual menu, prices, exact address, contact details,
and hours. The current content intentionally avoids inventing these details.

```bash
npm run lint
npm run build
npm start
```
# Aagan-Thakali
# Aagan-Thakali
