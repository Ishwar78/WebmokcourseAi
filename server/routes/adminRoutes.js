
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Admin = require("../models/Admin");

const router = express.Router();

// =================================
// ADMIN LOGIN
// POST /api/admin/login
// =================================

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
    }).select("+password");

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!admin.isActive) {
      return res.status(403).json({
        success: false,
        message: "Admin account is disabled",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    const token = jwt.sign(
      {
        id: admin._id,
        email: admin.email,
        role: admin.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    return res.status(200).json({
      success: true,
      message: "Admin login successful",

      token,

      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        roleName: admin.roleName || "Super Admin",
        isSuperAdmin: admin.isSuperAdmin !== false,
        permissions: Array.isArray(admin.permissions) ? admin.permissions : [],
      },
    });

  } catch (error) {
    console.error("Admin Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

// =================================
// VERIFY ADMIN TOKEN
// GET /api/admin/me
// =================================

router.get("/me", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    if (decoded.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access required",
      });
    }

    const admin = await Admin.findById(decoded.id);

    if (!admin || !admin.isActive) {
      return res.status(401).json({
        success: false,
        message: "Admin account not found or disabled",
      });
    }

    return res.status(200).json({
      success: true,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        roleName: admin.roleName || "Super Admin",
        isSuperAdmin: admin.isSuperAdmin !== false,
        permissions: Array.isArray(admin.permissions) ? admin.permissions : [],
      },
    });

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
});

// =================================
// ROLE MANAGEMENT MIDDLEWARE
// =================================

const verifyRoleManager = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access required",
      });
    }

    const currentAdmin = await Admin.findById(decoded.id);
    if (!currentAdmin || !currentAdmin.isActive) {
      return res.status(401).json({
        success: false,
        message: "Admin account not found or disabled",
      });
    }

    const canManageRoles =
      currentAdmin.isSuperAdmin !== false ||
      (Array.isArray(currentAdmin.permissions) &&
        currentAdmin.permissions.includes("roles"));

    if (!canManageRoles) {
      return res.status(403).json({
        success: false,
        message: "Only Super Admin can manage roles",
      });
    }

    req.currentAdmin = currentAdmin;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

// =================================
// LIST ALL ADMIN ROLE USERS
// GET /api/admin/roles
// =================================

router.get("/roles", verifyRoleManager, async (_req, res) => {
  try {
    const users = await Admin.find({})
      .select("-password")
      .sort({ isSuperAdmin: -1, createdAt: -1 });

    const formatted = users.map((u) => ({
      _id: u._id,
      name: u.name,
      email: u.email,
      role: u.role,
      roleName: u.roleName || (u.isSuperAdmin !== false ? "Super Admin" : "Staff"),
      isSuperAdmin: u.isSuperAdmin !== false,
      permissions: Array.isArray(u.permissions) ? u.permissions : [],
      isActive: u.isActive !== false,
      createdAt: u.createdAt,
    }));

    return res.status(200).json({
      success: true,
      users: formatted,
    });
  } catch (error) {
    console.error("Get Roles Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to load role users",
    });
  }
});

// =================================
// CREATE ROLE USER
// POST /api/admin/roles
// =================================

router.post("/roles", verifyRoleManager, async (req, res) => {
  try {
    const name = (req.body.name || "").trim();
    const email = (req.body.email || "").trim().toLowerCase();
    const password = req.body.password || "";
    const roleName = (req.body.roleName || "Custom Role").trim();
    const permissions = Array.isArray(req.body.permissions)
      ? [...new Set(req.body.permissions.map((p) => String(p).trim()).filter(Boolean))]
      : [];
    const isActive = req.body.isActive !== false;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const existing = await Admin.findOne({ email });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const created = await Admin.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
      roleName,
      isSuperAdmin: false,
      permissions,
      isActive,
    });

    return res.status(201).json({
      success: true,
      message: "Role user created successfully",
      user: {
        _id: created._id,
        name: created.name,
        email: created.email,
        role: created.role,
        roleName: created.roleName,
        isSuperAdmin: created.isSuperAdmin,
        permissions: created.permissions,
        isActive: created.isActive,
        createdAt: created.createdAt,
      },
    });
  } catch (error) {
    console.error("Create Role User Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create role user",
    });
  }
});

// =================================
// UPDATE ROLE USER
// PUT /api/admin/roles/:id
// =================================

router.put("/roles/:id", verifyRoleManager, async (req, res) => {
  try {
    const target = await Admin.findById(req.params.id);
    if (!target) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isSelf = String(target._id) === String(req.currentAdmin._id);

    if (req.body.name !== undefined) {
      const trimmedName = String(req.body.name).trim();
      if (!trimmedName) {
        return res.status(400).json({
          success: false,
          message: "Name cannot be empty",
        });
      }
      target.name = trimmedName;
    }

    if (req.body.email !== undefined) {
      const normalizedEmail = String(req.body.email).trim().toLowerCase();
      if (!normalizedEmail) {
        return res.status(400).json({
          success: false,
          message: "Email cannot be empty",
        });
      }
      if (normalizedEmail !== target.email) {
        const duplicate = await Admin.findOne({
          email: normalizedEmail,
          _id: { $ne: target._id },
        });
        if (duplicate) {
          return res.status(400).json({
            success: false,
            message: "Another account already uses this email",
          });
        }
        target.email = normalizedEmail;
      }
    }

    if (req.body.password) {
      if (String(req.body.password).length < 6) {
        return res.status(400).json({
          success: false,
          message: "Password must be at least 6 characters",
        });
      }
      target.password = await bcrypt.hash(String(req.body.password), 10);
    }

    if (req.body.roleName !== undefined && target.isSuperAdmin === false) {
      target.roleName = String(req.body.roleName).trim() || "Custom Role";
    }

    if (Array.isArray(req.body.permissions) && target.isSuperAdmin === false) {
      target.permissions = [
        ...new Set(req.body.permissions.map((p) => String(p).trim()).filter(Boolean)),
      ];
    }

    if (typeof req.body.isActive === "boolean") {
      if (isSelf && !req.body.isActive) {
        return res.status(400).json({
          success: false,
          message: "You cannot disable your own account",
        });
      }
      target.isActive = req.body.isActive;
    }

    await target.save();

    return res.status(200).json({
      success: true,
      message: "Role user updated successfully",
      user: {
        _id: target._id,
        name: target.name,
        email: target.email,
        role: target.role,
        roleName:
          target.roleName || (target.isSuperAdmin !== false ? "Super Admin" : "Staff"),
        isSuperAdmin: target.isSuperAdmin !== false,
        permissions: Array.isArray(target.permissions) ? target.permissions : [],
        isActive: target.isActive !== false,
        createdAt: target.createdAt,
      },
    });
  } catch (error) {
    console.error("Update Role User Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update role user",
    });
  }
});

// =================================
// DELETE ROLE USER
// DELETE /api/admin/roles/:id
// =================================

router.delete("/roles/:id", verifyRoleManager, async (req, res) => {
  try {
    const target = await Admin.findById(req.params.id);
    if (!target) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (String(target._id) === String(req.currentAdmin._id)) {
      return res.status(400).json({
        success: false,
        message: "You cannot delete your own account",
      });
    }

    if (target.isSuperAdmin !== false) {
      return res.status(400).json({
        success: false,
        message: "Primary Super Admin cannot be deleted",
      });
    }

    await target.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Role user deleted successfully",
    });
  } catch (error) {
    console.error("Delete Role User Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete role user",
    });
  }
});

module.exports = router;
