# Articles

A small Express + EJS application for listing and creating articles stored in MongoDB. Built as a practice project for Express routing, Mongoose models, and server-rendered views.

## Features

- List all articles
- View a single article by id
- Create an article through a form
- Demo routes for arithmetic and template rendering

## Tech stack

- Node.js
- Express
- EJS
- Mongoose
- MongoDB Atlas

## Getting started

```bash
npm install
export MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>/<database>"
node index.js
```

Then open <http://localhost:3000/articles>.

Create a `.env` file if you prefer, but the app reads the variable from the process environment. No credentials are stored in this repository.

## Routes

| Method | Path             | Description                  |
| ------ | ---------------- | ---------------------------- |
| GET    | `/`              | Health message               |
| GET    | `/articles`      | Render all articles          |
| GET    | `/article/:id`   | Render one article           |
| POST   | `/addArticle`    | Create an article            |
| GET    | `/file`          | Render the sample EJS view   |
| GET    | `/sum/:a/:b`     | Add two numbers              |

## Project structure

```
index.js          Express app and routes
models/Article.js Mongoose schema
views/            EJS templates
```

## Notes

- No authentication: anyone who can reach the app can add articles.
- `POST /addArticle` expects a form body with `title`, `content`, and `author`.
- This is a learning project, not a production service.
