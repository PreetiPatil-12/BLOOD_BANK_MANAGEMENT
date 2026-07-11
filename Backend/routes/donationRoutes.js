const express = require("express");

const router = express.Router();

const donationController = require("../controllers/donationController");

router.get("/", donationController.getDonations);

router.get("/:id", donationController.getDonationById);

router.post("/", donationController.addDonation);

router.put("/:id", donationController.updateDonation);

router.patch("/:id", donationController.patchDonation);

router.delete("/:id", donationController.deleteDonation);

module.exports = router;