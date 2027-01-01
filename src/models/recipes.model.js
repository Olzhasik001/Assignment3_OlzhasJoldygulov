const pool = require('../db');
const isUuid = require('../utils/isUuid');
const { isNonEmptyString, isPositiveInteger, checkFields } = require('../utils/validation');

const DIFFICULTIES = ['easy', 'medium', 'hard'];

const rules = {
  name: (v) => (isNonEmptyString(v) ? null : 'name must be a non-empty string'),
  cuisine: (v) => (isNonEmptyString(v) ? null : 'cuisine must be a non-empty string'),
  difficulty: (v) =>
    DIFFICULTIES.includes(v) ? null : `difficulty must be one of: ${DIFFICULTIES.join(', ')}`,
  cookingTime: (v) =>
    isPositiveInteger(v) ? null : 'cookingTime must be an integer greater than 0',
};

const validateRecipe = (body, options) => checkFields(rules, body, options);

// API field name -> column name; only these can be written by a client
const COLUMNS = {
  name: 'name',
  cuisine: 'cuisine',
  difficulty: 'difficulty',
  cookingTime: 'cooking_time',
};

const SELECTED = `id, name, cuisine, difficulty, cooking_time AS "cookingTime",
  created_at AS "createdAt", updated_at AS "updatedAt"`;

async function findAll(difficulty) {
  const filter = difficulty === undefined ? '' : 'WHERE lower(difficulty) = lower($1)';
  const values = difficulty === undefined ? [] : [difficulty];
  const { rows } = await pool.query(
    `SELECT ${SELECTED} FROM recipes ${filter} ORDER BY created_at, id`,
    values,
  );
  return rows;
}

async function findById(id) {
  if (!isUuid(id)) return undefined;
  const { rows } = await pool.query(`SELECT ${SELECTED} FROM recipes WHERE id = $1`, [id]);
  return rows[0];
}

async function create(body) {
  const { rows } = await pool.query(
    `INSERT INTO recipes (name, cuisine, difficulty, cooking_time)
     VALUES ($1, $2, $3, $4) RETURNING ${SELECTED}`,
    [body.name, body.cuisine, body.difficulty, body.cookingTime],
  );
  return rows[0];
}

// column names come from COLUMNS, values from the request go only into parameters
async function update(id, body) {
  if (!isUuid(id)) return undefined;
  const fields = Object.keys(COLUMNS).filter((field) => Object.hasOwn(body, field));
  const assignments = fields.map((field, index) => `${COLUMNS[field]} = $${index + 2}`);
  const { rows } = await pool.query(
    `UPDATE recipes SET ${[...assignments, 'updated_at = now()'].join(', ')}
     WHERE id = $1 RETURNING ${SELECTED}`,
    [id, ...fields.map((field) => body[field])],
  );
  return rows[0];
}

// PUT is validated to contain every field, so replacing is a full update
const replace = update;

async function remove(id) {
  if (!isUuid(id)) return false;
  const { rowCount } = await pool.query('DELETE FROM recipes WHERE id = $1', [id]);
  return rowCount > 0;
}

module.exports = { validateRecipe, findAll, findById, create, replace, update, remove };
