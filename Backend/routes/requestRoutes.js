const express = require("express");

const router = express.Router();

const requestController = require("../controllers/requestController");

router.get("/", requestController.getRequests);

router.get("/:id", requestController.getRequestById);

router.post("/", requestController.addRequest);

router.put("/:id", requestController.updateRequest);

router.patch("/:id", requestController.patchRequest);

router.delete("/:id", requestController.deleteRequest);

module.exports = router;