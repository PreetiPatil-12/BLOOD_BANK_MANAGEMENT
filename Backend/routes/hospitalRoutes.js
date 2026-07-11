const express = require("express");

const router = express.Router();

const hospitalController = require("../controllers/hospitalController");

router.get("/", hospitalController.getHospitals);

router.get("/:id", hospitalController.getHospitalById);

router.post("/", hospitalController.addHospital);

router.put("/:id", hospitalController.updateHospital);

router.patch("/:id", hospitalController.patchHospital);

router.delete("/:id", hospitalController.deleteHospital);

module.exports = router;