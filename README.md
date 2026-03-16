# Inventory Management App

A client-side inventory management application built with React.  
The app allows users to add, edit, delete, and persist inventory items using the browser’s local storage.

## Features

-   Add new inventory items
-   Edit existing items using dynamic routes
-   Delete items from the inventory
-   Shared form component for add/update flows
-   Client-side validation for all required fields
-   Persistent storage using `localStorage`
-   Toast notifications for user feedback
-   Custom 404 handling for invalid routes and item IDs

## Tech Stack

-   React
-   React Router DOM
-   Local Storage API
-   Sonner (toast notifications)
-   Tailwind CSS (utility-based styling)
-   Vercel

## Project Structure

```
. 📂 react-project-07
└── 📂 public/
│ └── 📂 fonts/
│ └── 📂 images/
└── 📂 src/
│ └── 📂 components/
│ └── 📂 pages/
│ ├── 📄 App.jsx
│ ├── 📄 index.css
│ ├── 📄 main.jsx
├── 📄 eslint.config.js
├── 📄 index.html
├── 📄 package-lock.json
├── 📄 package.json
├── 📄 README.md
├── 📄 vercel.json
└── 📄 vite.config.js
```

## Routing Overview

| Route         | Description          |
| ------------- | -------------------- |
| `/`           | Home page            |
| `/about`      | About page           |
| `/inventory`  | Inventory list view  |
| `/add`        | Add new item         |
| `/update/:id` | Update existing item |
| `*`           | 404 page             |

## Application Flow

-   **Add Items**  
    Uses a reusable `Form` component to create new inventory entries.

-   **Edit Items**  
    Uses the same `Form` component with pre-filled data based on the URL parameter (`/update/:id`).  
    Invalid or missing IDs immediately render the 404 page.

-   **State Management**  
    Inventory state is maintained in `App.jsx` and passed down via props.  
    All changes are automatically synchronized to `localStorage`.

---

## Vercel Rewrite Configuration

This project uses client-side routing via **React Router**. When deployed to Vercel, direct navigation or page refresh on routes like `/inventory` or `/update/:id` would otherwise result in a 404 error from the server.

### Why `vercel.json` Is Needed

-   Vercel serves static files by default
-   Routes such as `/add` or `/inventory` do not exist as physical files
-   On refresh or direct access, Vercel attempts to resolve these paths on the server and fails

### Rewrite Solution

A rewrite rule redirects all incoming requests to `index.html`, allowing React Router to take over routing on the client.

```json
{
    "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

### Result

-   Page refresh works on all routes
-   Direct URL access works correctly
-   404 handling is controlled by the React app, not the server

This configuration is required for any SPA using client-side routing when deployed on Vercel.

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/umairdalvi/react-project-07
cd react-project-07
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

---

## Notes

-   This project is fully client-side
-   No backend or database is used
-   Intended as a learning project for React state management, routing, and form handling
