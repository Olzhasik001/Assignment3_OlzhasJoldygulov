const recipes = require('../models/recipes.model');
const steps = require('../models/steps.model');
const sendError = require('../utils/sendError');

async function list(req, res) {
  const recipe = await recipes.findById(req.params.id);
  if (!recipe) return sendError(res, 404, 'Recipe not found');
  const records = await steps.findByRecipe(recipe.id);
  res.json({ count: records.length, data: records });
}

async function create(req, res) {
  const recipe = await recipes.findById(req.params.id);
  if (!recipe) return sendError(res, 404, 'Recipe not found');
  res.status(201).json({ data: await steps.create(recipe.id, req.body) });
}

async function remove(req, res) {
  const deleted = await steps.remove(req.params.id, req.params.stepId);
  if (!deleted) return sendError(res, 404, 'Step not found');
  res.status(204).end();
}

module.exports = { list, create, remove };
