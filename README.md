# MentorLagbe 🎓

Smart Tuition & Mentorship Platform: connects Students with verified Tutors.

## Purpose
Students and parents struggle to find verified tutors by subject, class level, mode and budget.
MentorLagbe lets Tutors post tuition batches, Students apply and track status, and Admins
moderate listings, users and Stripe revenue.

## Live URL
- Client: https://mentorlagbe-client-woad.vercel.app
- Server: https://mentorlagbe-server-832q.onrender.com
## Github Repo
Client: https://github.com/shamimreja-dev/mentorlagbe-client
Server: https://github.com/shamimreja-dev/mentorlagbe-server


## Admin Credentials
- Email: admin@mentorlagbe.com
- Password: Admin@123

## Test Accounts
- Tutor: rahim@tutor.com / Tutor@123
- Student: ayesha@student.com / Student@123

## Key Features
- Role-based auth (Student / Tutor / Admin) with BetterAuth + JWT
- Browse tuitions with server-side search, filters and pagination
- Student-only apply flow with duplicate prevention
- Tutor dashboard: post, edit, delete, activate/close tuitions, manage applicants
- Admin dashboard: user roles, tuition approval, Stripe transactions, platform stats
- Stripe Checkout (Pro Tutor $15 / Pro Student $10) with webhook + session verification
- ImgBB image upload for banners and profile photos
- Bookmarks (5 free / unlimited Pro), reviews & ratings, dark/light theme
- Collapsible responsive dashboard, skeleton loaders, 404 & error pages, toast notifications

## Tech Stack
Next.js (App Router), Tailwind CSS, DaisyUI, BetterAuth, Express, MongoDB, Stripe, ImgBB

## NPM Packages
**Client:** next, react, better-auth, daisyui, tailwindcss, sonner, framer-motion, next-themes, react-icons
**Server:** express, cors, dotenv, mongodb, better-auth, jose, stripe, multer, nodemon
