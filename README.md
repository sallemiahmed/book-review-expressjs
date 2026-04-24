# Book Review Application

Express.js + JWT authentication book review CRUD app.

## Run

```bash
npm install
npm start
```

Server runs on `http://localhost:5000`.

## Endpoints

### Public
- `GET /` — All books (Task 1)
- `GET /isbn/:isbn` — Get book by ISBN (Task 2)
- `GET /author/:author` — Get books by author (Task 3)
- `GET /title/:title` — Get books by title (Task 4)
- `GET /review/:isbn` — Get reviews for ISBN (Task 5)
- `POST /register` — Register new user (Task 6)
- `GET /async` — All books via async/await (Task 10)
- `GET /promise/isbn/:isbn` — ISBN via Promise (Task 11)
- `GET /promise/author/:author` — Author via Promise (Task 12)
- `GET /promise/title/:title` — Title via Promise (Task 13)

### Authenticated (session-based, /customer/*)
- `POST /customer/login` — Login returns JWT (Task 7)
- `PUT /customer/auth/review/:isbn?review=...` — Add/modify review (Task 8)
- `DELETE /customer/auth/review/:isbn` — Delete own review (Task 9)
