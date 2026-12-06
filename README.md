# UniGuide

## Our Story

University life can be exciting, but it can also be difficult to find reliable academic information in one place. Students often search separately for lecture notes, past questions, announcements, news, campus directions, and staff contacts.

UniGuide was created to solve that problem for Northwest University Kano students. It brings important learning resources, campus updates, profile management, location guidance, and administrator contact into one modern, accessible student platform.

UniGuide is designed as a practical digital companion for students: simple to navigate, responsive on every device, and structured around the activities that matter throughout an academic session.

## Tech Stack

- **Frontend:** React 19 and Vite
- **Routing:** React Router
- **UI:** Modern responsive CSS, React Icons, and reusable components
- **Backend:** Node.js and Express
- **Database:** MySQL
- **File Uploads:** Multer
- **Security and HTTP:** JWT support, CORS, Helmet, and Axios

> The current demonstration runs with mock authentication and filesystem-backed profile/document storage. The Express server also includes MySQL dependencies and database configuration so the project can be connected to a real MySQL database.

## Main Features

### Landing Page

- Modern EduGuide hero section
- Header and responsive mobile navigation
- Study resources and academic services
- Northwest University Kano location and embedded map
- Contact section
- Sticky WhatsApp contact button

### Authentication

- Modern login and registration pages
- Password visibility controls
- API response notifications
- Protected dashboard routing

### Demo Login

- **Email:** `student@eduguide.com`
- **Password:** `12345`

### Student Dashboard

- Overview of campus activity
- Latest news and announcements
- Lecture notes and past questions
- Searchable academic resources
- Modern PDF/document preview modal
- Download support
- Campus map and important locations
- Editable student profile
- Persistent profile image uploads
- Persistent document uploads
- Notification and logout controls

## Project Structure

```text
frontend/
├── public/
├── src/
│   ├── components/       # Authentication, header, toast, and shared UI
│   ├── pages/            # Landing and dashboard pages
│   ├── api.js            # Axios API configuration
│   └── App.jsx           # Application routes
└── README.md

backend/
├── index.js              # Express server entry point
├── routes/               # Authentication and application routes
├── middleware/           # Request authentication middleware
└── config/               # Database and JWT configuration

uploads/
├── documents/            # Uploaded lecture notes and documents
└── profiles/             # Uploaded profile images and profile data
```

## Getting Started

### Requirements

- Node.js 18 or newer
- npm
- MySQL if enabling database-backed features

### 1. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 2. Start the Frontend

```bash
npm run dev
```

Open the URL displayed by Vite, normally:

```text
http://localhost:5173
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Start the Backend

```bash
npm start
```

The API server normally runs at:

```text
http://localhost:5000
```

## Uploaded Files

Uploads are stored locally in:

- `uploads/profiles` — profile photos
- `uploads/documents` — lecture notes and academic documents

Document and profile metadata are persisted in JSON files under their respective upload folders.

## WhatsApp Support

The landing page and dashboard include a sticky WhatsApp contact button linked to:

```text
+234 706 091 3899
```

## Available Frontend Scripts

```bash
npm run dev      # Start Vite development server
npm run build    # Create production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build
```

## Vision

UniGuide aims to become a complete academic companion: more learning resources, richer campus services, reliable institution updates, and a stronger connection between Northwest University Kano students and the information they need.
