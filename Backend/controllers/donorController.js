const Donor = require("../models/donorModel");

// GET ALL DONORS
exports.getDonors = function(req,res){

    Donor.getDonors(function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// GET DONOR BY ID
exports.getDonorById = function(req,res){

    Donor.getDonorById(req.params.id,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// ADD DONOR
exports.addDonor = function(req,res){

    Donor.addDonor(req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Donor Added Successfully",

            id:result.insertId

        });

    });

};

// UPDATE DONOR
exports.updateDonor = function(req,res){

    Donor.updateDonor(req.params.id,req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Donor Updated Successfully"

        });

    });

};

// PATCH DONOR
exports.patchDonor = function(req,res){

    Donor.patchDonor(req.params.id,req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Donor Updated"

        });

    });

};

// DELETE DONOR
exports.deleteDonor = function(req,res){

    Donor.deleteDonor(req.params.id,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Donor Deleted Successfully"

        });

    });

};