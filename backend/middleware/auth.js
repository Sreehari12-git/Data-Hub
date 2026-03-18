import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
const authHeader = req.headers.authorization;
  // 1️⃣ Check token exists
  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }


  const token1 = authHeader.split(" ")[1];

  try {
    // 2️⃣ Verify token
    const decoded = jwt.verify(token1, process.env.JWT_SECRET);

    // 3️⃣ Attach user to request
    req.user = decoded;

    next(); // move to next function

  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

export default auth;