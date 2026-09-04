<div align="center">

# ⚡ WebStarts CRM & Sales Workspace

**A lightning-fast, opinionated personal sales pipeline & execution workspace for solo founders, dev agencies, and technical consultants.**

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![Status: Production Ready](https://img.shields.io/badge/Status-Production%20Ready-blue.svg)](#)
[![Zero Build Step](https://img.shields.io/badge/Build-Zero%20Config%20%2F%20Vanilla%20ES6+-orange.svg)](#)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-brightgreen.svg)](https://nir-bhay.github.io/webstarts-crm/)

*Built because Salesforce and HubSpot are slow, bloated data-entry chores that get abandoned within a week.*

[**Explore Live Demo »**](https://nir-bhay.github.io/webstarts-crm/) · [Key Features](#-key-features) · [Quick Start](#-quick-start) · [Cloud Sync Architecture](#-offline-first--cloud-sync)

</div>

---

## 💡 The Philosophy

Most solo operators and boutique dev agencies don't need a 50-step enterprise CRM with complex permission matrices and 12-page onboarding forms. 

They need:
1. **Instant Clarity**: Who needs a follow-up right now? Which deals are stalling?
2. **Execution Velocity**: Moving a card should take **0 milliseconds**, not a 3-second page refresh.
3. **Action Discipline**: A deal without a scheduled Next Action is a dead deal.
4. **Unified Workflow**: Coding tasks, client calls, and proposal follow-ups side-by-side in one place.

**WebStarts CRM** is engineered from scratch around these exact operational realities.

---

## ✨ Key Features

### 1. ⚡ 60fps Optimistic Sales Kanban
- **Instant Drag & Drop**: Card drops execute immediately with zero DOM rebuild delay using optimized SortableJS integration.
- **Visual Pulse Confirmation**: Dropped cards emit a smooth 700ms emerald pulse (`.card-just-moved`) confirming state persistence.
- **Custom Pipeline Stages**: Add, reorder, rename, or delete stages on the fly with safe deal reassignment.
- **Deal Variance Tracking**: Real-time comparison between original quoted value vs current contract value to catch scope creep and discounting early.

### 2. 📋 Dedicated Execution Task Board
- **3-Column Kanban Workflow**: Manage `TO DO`, `IN PROGRESS`, and `DONE` tasks.
- **Workflow Categories**:
  - 💻 **Coding / Tech**: API endpoints, webhook debugging, performance tuning, deployments.
  - 📞 **Client Talk**: Architecture walkthroughs, SLA reviews, negotiation syncs.
  - 🎯 **Sales Follow-up**: Figma UX audits, statement of work reviews, proposal check-ins.
  - 📝 **General To-Do**: Agency deck revisions, outreach lists.
- **Deal-Linked Context**: Click any `@ClientName` badge on a task card to slide open the full deal history and timeline.

### 3. 🎯 Action Discipline Engine
- Prominently flags any active deal lacking an explicit next action and due date.
- Categorizes tasks into **Overdue**, **Due Today**, and **Upcoming**.
- Streamlined filter toolbar with dynamic counters for **Needs Attention**, **Hot Deals**, and **Waiting for Client**.

### 4. 📱 Mobile-First Responsive Design
- Off-canvas drawer navigation for mobile devices.
- Swipe-friendly column layouts and mobile stage navigation pills.
- Adaptive quick-actions that fit comfortably on small touch screens.

### 5. 🛡️ Zero Native Browser Alerts
- No native `alert()`, `confirm()`, or `prompt()` interruptions.
- Accessible custom modals with inline validation and non-blocking toast notifications.

---

## ☁️ Offline-First & Cloud Sync

WebStarts CRM operates **100% offline out-of-the-box** using browser `localStorage` with automated state recovery.

### Optional Supabase Cloud Sync (1-Minute Setup)
Connect your free Supabase instance without setting up backend servers:
1. Open **Settings / DB Sync** in the top navigation.
2. Enter your **Supabase URL** and **Anon Key**.
3. Run the included SQL schema generator to create the table:

```sql
create table if not exists public.webstarts_workspace (
  id text primary key default 'primary_workspace',
  leads jsonb not null default '[]'::jsonb,
  stages jsonb not null default '[]'::jsonb,
  tasks jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.webstarts_workspace enable row level security;
create policy "Allow anonymous workspace read/write"
  on public.webstarts_workspace for all using (true) with check (true);
```
4. All updates will automatically debounce and sync with the cloud with real-time status indicators.

---

## 🚀 Quick Start

### Option 1: Run Locally (Zero Dependencies)

Since WebStarts CRM uses standard modern web technologies without complex build tooling, you can run it with any static server:

```bash
# Clone the repository
git clone https://github.com/Nir-Bhay/webstarts-crm.git
cd webstarts-crm

# Serve using Python 3
python -m http.server 3000

# Or serve using Node.js / npx
npx serve .
```

Open `http://localhost:3000` in your web browser.

### Option 2: Deploy to GitHub Pages / Vercel
Simply push this repository to GitHub and enable **GitHub Pages** under `Settings > Pages > Deploy from branch (main / root)`.

---

## 🛠️ Tech Stack

- **Frontend**: Vanilla HTML5, Modern ES6+ JavaScript, CSS3 Design Tokens & CSS Grid.
- **Drag & Drop Engine**: [SortableJS](https://github.com/SortableJS/Sortable) with custom optimistic state reconciliation.
- **Persistence**: `localStorage` (Offline-First) + optional [Supabase REST API](https://supabase.com/).
- **Design System**: Tailored Linear/Inter-inspired typography, emerald accents, and zero CSS frameworks.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <sub>Crafted with passion by <a href="https://github.com/Nir-Bhay">Nirbhay Hiwse</a> for founders who build & close.</sub>
</div>
