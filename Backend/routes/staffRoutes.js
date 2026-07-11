const express=require("express");

const router=express.Router();

const staffController=require("../controllers/staffController");

router.get("/",staffController.getStaff);

router.get("/:id",staffController.getStaffById);

router.post("/",staffController.addStaff);

router.put("/:id",staffController.updateStaff);

router.patch("/:id",staffController.patchStaff);

router.delete("/:id",staffController.deleteStaff);

module.exports=router;