const express = require("express");
const router = express.Router();
const admin = require("../controllers/adminController");
router.post("/register", admin.register);
router.get("/users", admin.listUsers);
router.get("/stats", admin.stats);
router.get("/pdf", admin.pdfReport);
module.exports = router;