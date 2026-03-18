const isAdmin = (req, res, next) => {
  // 1️⃣ Check if user exists (safety check)
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // 2️⃣ Check role
  if (req.user.role !== "ADMIN") {
    return res.status(403).json({ message: "Access denied. Admin only." });
  }

  // 3️⃣ If admin → allow request
  next();
};

export default isAdmin;