import jwt from "jsonwebtoken";

export function authMiddleware(req, res, next) {
  try {
    // 1. Read Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    // 2. Extract token — format: "Bearer tokenhere"
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Invalid token format" });
    }

    // 3. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Save user info in req.user
    req.user = { id: decoded.id };

    // 5. Continue to next middleware or controller
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}
