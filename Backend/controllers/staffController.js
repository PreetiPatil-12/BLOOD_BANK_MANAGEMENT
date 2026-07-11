const Staff=require("../models/staffModel");

exports.getStaff=function(req,res){

    Staff.getStaff(function(err,result){

        if(err) return res.status(500).json(err);

        res.json(result);

    });

};

exports.getStaffById=function(req,res){

    Staff.getStaffById(req.params.id,function(err,result){

        if(err) return res.status(500).json(err);

        res.json(result);

    });

};

exports.addStaff=function(req,res){

    Staff.addStaff(req.body,function(err,result){

        if(err) return res.status(500).json(err);

        res.json({
            message:"Staff Added Successfully",
            id:result.insertId
        });

    });

};

exports.updateStaff=function(req,res){

    Staff.updateStaff(req.params.id,req.body,function(err){

        if(err) return res.status(500).json(err);

        res.json({
            message:"Staff Updated Successfully"
        });

    });

};

exports.patchStaff=function(req,res){

    Staff.patchStaff(req.params.id,req.body,function(err){

        if(err) return res.status(500).json(err);

        res.json({
            message:"Staff Updated"
        });

    });

};

exports.deleteStaff=function(req,res){

    Staff.deleteStaff(req.params.id,function(err){

        if(err) return res.status(500).json(err);

        res.json({
            message:"Staff Deleted Successfully"
        });

    });

};