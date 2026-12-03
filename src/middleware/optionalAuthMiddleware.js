import {
  authMiddleware,
} from "./authMiddleware.js";

export const optionalAuthMiddleware = (
  req,
  res,
  next
) => {
  if (!req.headers.authorization) {
    return next();
  }

  return authMiddleware(req, res, next);
};