const pool = require('../db');
const isUuid = require('../utils/isUuid');
const { isNonEmptyString, isPositiveInteger, checkFields } = require('../utils/validation');

const rules = {
  position: (v) => (isPositiveInteger(v) ? null : 'position must be an integer greater than 0'),
  instruction: (v) => (isNonEmptyString(v) ? null : 'instruction must be a non-empty string'),
};

const validateStep = (body) => checkFields(rules, body);

const SELECTED = 'id, recipe_id AS "recipeId", position, instruction, created_at AS "createdAt"';

async function findByRecipe(recipeId) {
  const { rows } = await pool.query(
    `SELECT ${SELECTED} FROM steps WHERE recipe_id = $1 ORDER BY position, created_at`,
    [recipeId],
  );
  return rows;
}

async function create(recipeId, { position, instruction }) {
  const { rows } = await pool.query(
    `INSERT INTO steps (recipe_id, position, instruction)
     VALUES ($1, $2, $3) RETURNING ${SELECTED}`,
    [recipeId, position, instruction],
  );
  return rows[0];
}

// both ids must match, so a step of another recipe is not deleted
async function remove(recipeId, stepId) {
  if (!isUuid(recipeId) || !isUuid(stepId)) return false;
  const { rowCount } = await pool.query('DELETE FROM steps WHERE id = $1 AND recipe_id = $2', [
    stepId,
    recipeId,
  ]);
  return rowCount > 0;
}

module.exports = { validateStep, findByRecipe, create, remove };
