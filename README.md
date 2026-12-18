# Blog Website

A small full-stack blog built with **React**, **PHP** and **MySQL**. Visitors can read blogs, and logged-in users can favourite blogs and send feedback.

## Features

- **Sign up, login and logout** using PHP sessions, with hashed passwords and clear error messages
- **Home page** listing blogs from the database, and a full-blog page for each one
- **Favourites** (logged-in users only): star a blog to save it, shown in a dedicated Favourites page with a designed empty state
- **Contact Us** page with contact details and a feedback form
  - Feedback requires login; the name and email are filled in from the account (the email can't be edited)
  - If a visitor writes a message and is sent to log in, the message is kept and restored afterwards
- **Auto-fading messages** for errors, success and notices
- **Email validation** that checks the format and that the domain can receive mail

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React (Vite), React Router |
| Backend | PHP 8 (plain PHP, PDO) |
| Database | MySQL / MariaDB (via XAMPP) |

## Project structure

```
blog_demo/
├── database/
│   └── blog_db.sql          # tables and sample blog posts
├── backend/
│   ├── config/db.php        # database connection
│   ├── helpers/validate.php # email validation
│   └── api/                 # PHP endpoints (JSON)
└── frontend/
    ├── .env.example
    ├── vite.config.js       # dev server + proxy to PHP
    └── src/
        ├── components/      # Navbar, PostCard, FavouriteButton, Message
        ├── context/         # AuthContext, FavouritesContext
        ├── pages/           # Home, PostDetail, Login, Signup, Contact, Favourites
        ├── services/api.js  # all calls to the PHP backend
        └── utils/           # helpers
```

## Getting started

### Requirements

- [XAMPP](https://www.apachefriends.org/) (Apache, MySQL, PHP 8+)
- [Node.js](https://nodejs.org/) 20.19 or newer
- Git

### 1. Get the code

Clone the project into XAMPP's web folder, in a folder named `blog_demo`:

```
cd C:\xampp\htdocs
git clone https://github.com/Aakash-Singh-21-dev/blog-demo.git blog_demo
```

### 2. Start the servers

Open the XAMPP Control Panel and start **Apache** and **MySQL**.

### 3. Create the database

1. Open `http://localhost/phpmyadmin`
2. Click **Import**, choose `database/blog_db.sql`, and click **Import**

This creates the `blog_db` database, its tables and a few sample blog posts.

The backend connects as `root` with an empty password (XAMPP's default). If yours is different, edit `backend/config/db.php`.

### 4. Start the frontend

```
cd C:\xampp\htdocs\blog_demo\frontend
copy .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`.

If the blogs don't load, check that this address shows JSON:
`http://localhost/blog_demo/backend/api/get_posts.php`

### 5. Try it

Click the login icon, choose **Sign up** to create an account, then log in. You can then favourite blogs and send feedback.

## How it works

React runs on the Vite dev server (`localhost:5173`) and PHP runs on Apache. The dev server **proxies** every request that starts with `/api` to the PHP backend (see `vite.config.js`). The browser sees one site, so the PHP session cookie works without any extra cross-origin setup.

## API endpoints

| Endpoint | Method | Login needed | Purpose |
|---|---|---|---|
| `register.php` | POST | No | Create an account (also logs in) |
| `login.php` | POST | No | Log in |
| `logout.php` | POST | No | Log out |
| `check_session.php` | GET | No | Is the user still logged in? |
| `get_posts.php` | GET | No | List all blogs |
| `get_post.php?id=` | GET | No | One blog with full content |
| `submit_feedback.php` | POST | Yes | Save feedback |
| `get_favourites.php` | GET | Yes | The user's favourite blogs |
| `toggle_favourite.php` | POST | Yes | Add or remove a favourite |

## Database tables

- `users`: name, email (unique), hashed password
- `posts`: title, excerpt, content, author, date
- `feedback`: name, email, message, date
- `favourites`: links a user to a post (one row per favourite)

## Security notes

- Passwords are hashed with `password_hash()` and checked with `password_verify()`
- All database queries use prepared statements (protection against SQL injection)
- The session id is regenerated at login and signup
- Rules are enforced on the server, not only in the browser: feedback and favourites require a login, and the feedback email always comes from the session

## Limitations and ideas for improvement

- Emails are checked for format and a valid domain, but not verified (no confirmation email is sent)
- There is no page for writing blogs; posts are added directly in the database
- Database credentials are set for local development
- The proxy is for development; a production setup would build the frontend and serve it from the same origin as the PHP backend
- Possible additions: password reset, pagination, search, an admin area

## Author

Built by [Aakash](https://github.com/Aakash-Singh-21-dev) as a practice project for learning React, PHP and MySQL.