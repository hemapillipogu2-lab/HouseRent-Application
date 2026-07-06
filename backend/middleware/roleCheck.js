// Usage: authorizeRoles("admin"), authorizeRoles("owner", "admin"), etc.
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Requires one of these roles: ${allowedRoles.join(", ")}`,
      });
    }
    next();
  };
};

// Ensures an owner has been approved by admin before doing owner actions
const requireApprovedOwner = (req, res, next) => {
  if (req.user.role !== "owner" || req.user.ownerStatus !== "approved") {
    return res.status(403).json({
      message: "Your owner account is not approved yet. Please wait for admin approval.",
    });
  }
  next();
};

module.exports = { authorizeRoles, requireApprovedOwner };
