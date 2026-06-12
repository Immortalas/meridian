import { validationResult } from 'express-validator';

/** Run an array of express-validator checks then surface errors. */
export function validate(checks) {
  return async (req, res, next) => {
    await Promise.all(checks.map((c) => c.run(req)));
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ errors: errors.array() });
    }
    next();
  };
}
