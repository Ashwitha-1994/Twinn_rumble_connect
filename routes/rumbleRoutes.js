const express = require("express");
const router = express.Router();

const rumbleController = require("../controllers/rumbleController");

router.get("/connect", rumbleController.connect);

module.exports = router;