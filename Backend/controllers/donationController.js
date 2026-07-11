const Donation = require("../models/donationModel");

// GET ALL
exports.getDonations = function(req,res){

    Donation.getDonations(function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// GET BY ID
exports.getDonationById = function(req,res){

    Donation.getDonationById(req.params.id,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// POST
exports.addDonation = function(req,res){

    Donation.addDonation(req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Donation Added Successfully",

            id:result.insertId

        });

    });

};

// PUT
exports.updateDonation = function(req,res){

    Donation.updateDonation(req.params.id,req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Donation Updated Successfully"

        });

    });

};

// PATCH
exports.patchDonation = function(req,res){

    Donation.patchDonation(req.params.id,req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Donation Updated"

        });

    });

};

// DELETE
exports.deleteDonation = function(req,res){

    Donation.deleteDonation(req.params.id,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Donation Deleted Successfully"

        });

    });

};