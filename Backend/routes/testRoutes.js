const express = require("express");

const router = express.Router();

const testController = require("../controllers/testController");

router.get("/", testController.getTests);

router.get("/:id", testController.getTestById);

router.post("/", testController.addTest);

router.put("/:id", testController.updateTest);

router.patch("/:id", testController.patchTest);

router.delete("/:id", testController.deleteTest);

module.exports = router;