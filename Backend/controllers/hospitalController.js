const Hospital = require("../models/hospitalModel");

// GET ALL
exports.getHospitals = function(req,res){

    Hospital.getHospitals(function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// GET BY ID
exports.getHospitalById = function(req,res){

    Hospital.getHospitalById(req.params.id,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// POST
exports.addHospital = function(req,res){

    Hospital.addHospital(req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Hospital Added Successfully",

            id:result.insertId

        });

    });

};

// PUT
exports.updateHospital = function(req,res){

    Hospital.updateHospital(req.params.id,req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Hospital Updated Successfully"

        });

    });

};

// PATCH
exports.patchHospital = function(req,res){

    Hospital.patchHospital(req.params.id,req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Hospital Updated"

        });

    });

};

// DELETE
exports.deleteHospital = function(req,res){

    Hospital.deleteHospital(req.params.id,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Hospital Deleted Successfully"

        });

    });

};