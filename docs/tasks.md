# Tasks

This document contains the implementation roadmap for the Karaoke PWA.

Rules

- Complete tasks from top to bottom.
- Do not skip phases unless instructed.
- Every task should be completed before moving to the next.
- Keep pull requests small and focused.
- Mark completed tasks with ✅.

---

# Phase 0 — Project Setup

## Repository

- [x] Initialize Next.js project
- [ ] Initialize Laravel API
- [x] Configure project structure
- [x] Configure environment variables
- [ ] Configure Git

## Frontend

- [x] Install Tailwind CSS
- [x] Install shadcn/ui
- [x] Configure App Router
- [x] Configure TypeScript
- [x] Configure React Query
- [x] Configure Axios
- [x] Configure PWA

## Backend

- [ ] Configure Laravel
- [ ] Configure API routes
- [ ] Configure Resources
- [ ] Configure Services
- [ ] Configure Repositories
- [ ] Configure Requests

---

# Phase 1 — Authentication

## Admin

- [ ] Google Login
- [x] NextAuth configuration
- [ ] Protected admin routes
- [ ] Logout

## Guest

- [ ] QR Join page
- [ ] Guest name entry
- [ ] Generated guest names
- [ ] Guest session

---

# Phase 2 — Karaoke Sessions

## Admin

- [ ] Create karaoke session
- [ ] End karaoke session
- [ ] Display QR Code
- [ ] Display session code

## Guest

- [ ] Join session
- [ ] Leave session
- [ ] Session validation

---

# Phase 3 — Song Queue

## Guest

- [ ] Search songs
- [ ] View search results
- [ ] Queue song
- [ ] Cancel queued song

## Admin

- [ ] View queue
- [ ] Remove song
- [ ] Reorder queue
- [ ] Skip song

---

# Phase 4 — Playback

## Main Screen

- [ ] Current song
- [ ] Lyrics display
- [ ] Next songs
- [ ] Queue count
- [ ] QR code display

## Admin

- [ ] Start playback
- [ ] Pause
- [ ] Resume
- [ ] Stop

---

# Phase 5 — Token System

## Guest

- [ ] Default 10 free tokens
- [ ] Display remaining tokens
- [ ] Prevent requests when out of tokens

## Admin

- [ ] Add tokens
- [ ] Remove tokens
- [ ] View token history

---

# Phase 6 — Dashboard

## Statistics

- [ ] Active guests
- [ ] Active session
- [ ] Songs queued
- [ ] Songs completed

## Guest Management

- [ ] Guest list
- [ ] Kick guest
- [ ] Rename guest

---

# Phase 7 — Polish

## UI

- [ ] Loading states
- [ ] Empty states
- [ ] Error states
- [ ] Mobile optimization
- [ ] Tablet optimization
- [ ] TV layout optimization

## PWA

- [ ] Install prompt
- [ ] Offline page
- [ ] Manifest
- [ ] Icons

---

# Phase 8 — Security

- [ ] Route protection
- [ ] Input validation
- [ ] API authorization
- [ ] Rate limiting
- [ ] Logging
- [ ] Error handling

---

# Phase 9 — Testing

- [ ] Authentication testing
- [ ] Queue testing
- [ ] Playback testing
- [ ] Token testing
- [ ] Mobile testing
- [ ] PWA testing

---

# Future

- [ ] Payments
- [ ] Premium Tokens
- [ ] Multiple Karaoke Rooms
- [ ] Song Favorites
- [ ] Notifications
- [ ] Analytics
- [ ] Admin Reports
