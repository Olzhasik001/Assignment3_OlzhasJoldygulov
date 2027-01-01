const express = require('express');
const controller = require('../controllers/steps.controller');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');
const { validateStep } = require('../models/steps.model');

// mergeParams gives access to :id from the parent path
const router = express.Router({ mergeParams: true });

router
  .route('/')
  .get(controller.list)
  .post(validate(validateStep), controller.create)
  .all(methodNotAllowed('GET, POST'));

router.route('/:stepId').delete(controller.remove).all(methodNotAllowed('DELETE'));

module.exports = router;
