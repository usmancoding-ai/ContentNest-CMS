# ContentNest — News & Article Publishing Platform (CMS)

ContentNest is a full-stack news and content publishing platform built with a **Next.js (App Router)** frontend and a **Node.js / Express** backend powered by **MongoDB**. It provides public readers with fast article browsing, search, category/tag filtering, sharing, newsletter subscriptions, and push notifications, alongside a complete **Admin CMS Dashboard** for managing content, media, and inquiries.

---

## Key Features

### Reader Experience
- **Homepage Sections:** Breaking news, featured posts, most-read articles, latest posts, and topic sections (such as Sports and Technology).
- **Article Detail Pages (`/posts/[slug]`):** Full article rendering, category and tag badges, related/trending posts, social share links, and view count tracking.
- **Category & Tag Browsing (`/category/[slug]`, `/tag/[slug]`):** Filtered article listings by category or tag.
- **Search (`/search`):** Client-side search across fetched published post titles with sorting by date or relevance.
- **Email & Newsletter Notifications (Brevo):** Reader newsletter signups synced to Brevo contact lists, with email notifications sent for new posts.
- **Browser Push Notifications (FCM):** Web push opt-in via Firebase Cloud Messaging (FCM) to deliver push notifications when new articles are published.
- **Contact Form:** Visitor inquiries stored in MongoDB.

### Admin CMS Dashboard (`/admin/dashboard`)
- **Article Management:** Create, edit, trash, restore, and delete articles using a **Tiptap** rich-text editor along with metadata and SEO fields.
- **Taxonomy & Media:** Manage categories and tags, browse/upload images via **Multer** and **Cloudinary**, and review contact entries.

### SEO, Analytics & Monetization
- Dynamic metadata, Open Graph & Twitter cards, JSON-LD structured data, dynamic `sitemap.xml`, and `robots.txt`.
- Google Indexing API notification hooks triggered on post publish.
- Google Analytics and AdSense script integration in the root layout.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | Next.js 14 (App Router), React 18, JavaScript / JSX, CSS, Mantine, Tiptap Editor |
| **Backend** | Node.js, Express.js, Mongoose, Multer |
| **Database & Media** | MongoDB, Cloudinary |
| **Auth & Integrations** | bcryptjs, JSON Web Tokens (JWT), Firebase Cloud Messaging (FCM) / Firebase Admin, Brevo, Google APIs |
| **Deployment** | Vercel (Frontend & Backend monorepo configuration via `vercel.json`) |

---

## Project Structure

```text
contentnest-main/
├── backend/
│   ├── config/          # Firebase Admin initialization
│   ├── models/          # Mongoose schemas (Post, Admin, Subscriber, Contact, Token)
│   ├── routes/          # Express API routes (posts, category, tags, admin, media, contact, email, subscribe, token, push)
│   ├── utils/           # Notification & logging utilities
│   ├── cloudinary.js    # Cloudinary configuration
│   ├── server.js        # Express app entry point
│   └── vercel.json      # Vercel routing configuration for backend
├── frontend/
│   ├── public/          # Static assets & Firebase messaging service worker
│   └── src/
│       ├── app/         # Next.js App Router pages, API routes, sitemap & robots
│       └── components/  # UI components, editors, managers & providers
└── README.md
