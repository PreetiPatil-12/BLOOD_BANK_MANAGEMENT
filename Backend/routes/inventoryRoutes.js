const express = require("express");

const router = express.Router();

const inventoryController = require("../controllers/inventoryController");

router.get("/", inventoryController.getInventory);

router.get("/:id", inventoryController.getInventoryById);

router.post("/", inventoryController.addInventory);

router.put("/:id", inventoryController.updateInventory);

router.patch("/:id", inventoryController.patchInventory);

router.delete("/:id", inventoryController.deleteInventory);

module.exports = router;