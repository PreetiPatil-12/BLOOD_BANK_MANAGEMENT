const express = require("express");

const router = express.Router();

const donorController = require("../controllers/donorController");

router.get("/", donorController.getDonors);

router.get("/:id", donorController.getDonorById);

router.post("/", donorController.addDonor);

router.put("/:id", donorController.updateDonor);

router.patch("/:id", donorController.patchDonor);

router.delete("/:id", donorController.deleteDonor);

module.exports = router;