const MAX_INTEGER = 2147483647; // the largest value of a PostgreSQL INTEGER

const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;

const isPositiveInteger = (value) => Number.isInteger(value) && value > 0 && value <= MAX_INTEGER;

// all fields are required, except in partial mode (PATCH)
function checkFields(rules, body, { partial = false } = {}) {
  const errors = [];
  for (const [field, rule] of Object.entries(rules)) {
    if (!Object.hasOwn(body, field)) {
      if (!partial) errors.push(`${field} is required`);
      continue;
    }
    const error = rule(body[field]);
    if (error) errors.push(error);
  }
  return errors;
}

module.exports = { isNonEmptyString, isPositiveInteger, checkFields };
