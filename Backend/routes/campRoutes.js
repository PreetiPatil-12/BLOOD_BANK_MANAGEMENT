const express=require("express");

const router=express.Router();

const campController=require("../controllers/campController");

router.get("/",campController.getCamps);

router.get("/:id",campController.getCampById);

router.post("/",campController.addCamp);

router.put("/:id",campController.updateCamp);

router.patch("/:id",campController.patchCamp);

router.delete("/:id",campController.deleteCamp);

module.exports=router;