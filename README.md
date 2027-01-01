# Assignment 3: Recipes API with PostgreSQL

Olzhas Joldygulov, group SE-2533, last digit of student ID: 3, variant 3 (recipes).

## Setup from zero
Needs Node.js 22+ and PostgreSQL 14+.

    createdb -U postgres recipes_db
    psql -U postgres -d recipes_db -f db/schema.sql
    psql -U postgres -d recipes_db -f db/seed.sql
    cp .env.example .env      # Windows: copy .env.example .env
    npm install
    npm start                 # http://localhost:3000

Put your PostgreSQL password into `DATABASE_URL` in `.env`. Running `schema.sql` again deletes the existing data.

## ER diagram
![ER diagram](docs/er-diagram.png)

## Endpoints
- `GET /` API info
- `GET /api/recipes` list, optional `?difficulty=easy|medium|hard`
- `GET /api/recipes/:id` recipe with its steps
- `POST /api/recipes` create
- `PUT /api/recipes/:id` replace
- `PATCH /api/recipes/:id` partial update
- `DELETE /api/recipes/:id` delete with its steps
- `GET /api/recipes/:id/steps` list steps
- `POST /api/recipes/:id/steps` add a step (`position`, `instruction`)
- `DELETE /api/recipes/:id/steps/:stepId` delete a step
- `GET /api/recipes/:id/similar` meal from TheMealDB

## External API
TheMealDB: `https://www.themealdb.com/api/json/v1/1/search.php?s=<recipe name>`.
Returned fields: `category`, `area`, `imageUrl`. A meal with exactly the same name is preferred, otherwise the first search result is used.

| Case | Status |
|---|---|
| Recipe not found, or no matching meal | 404 |
| TheMealDB is unreachable, answers with an error or invalid JSON | 502 |
| No answer within 5 seconds | 504 |

## What changed since Assignment 2
- `models/recipes.model.js` now runs SQL instead of reading a JSON file; `data/` is removed.
- Added `db.js`, the steps model, controller and routes, the TheMealDB service, `db/`, `docs/`, and helpers in `utils/`.
- `app.js` mounts the steps router; the error handler knows external API errors.
- The recipes controller barely changed because the model kept the same functions. It only gained steps in `getById` and the new `getSimilar`.

## Tests
Load the seed data, start the server, then run `postman/assignment3.postman_collection.json` in the Collection Runner.
![Runner](docs/runner.png)

## AI usage statement
I used Claude (Anthropic) to explain the assignment and to generate the code for Assignment 3 (database layer, steps, external API), the SQL files, the ER diagram, this README and the Postman collection. In Assignment 2 it was used to generate the Express version, its README and collection.
