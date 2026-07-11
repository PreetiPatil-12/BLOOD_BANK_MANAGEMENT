const Camp=require("../models/campModel");

exports.getCamps=function(req,res){

    Camp.getCamps(function(err,result){

        if(err) return res.status(500).json(err);

        res.json(result);

    });

};

exports.getCampById=function(req,res){

    Camp.getCampById(req.params.id,function(err,result){

        if(err) return res.status(500).json(err);

        res.json(result);

    });

};

exports.addCamp=function(req,res){

    Camp.addCamp(req.body,function(err,result){

        if(err) return res.status(500).json(err);

        res.json({
            message:"Camp Added Successfully",
            id:result.insertId
        });

    });

};

exports.updateCamp=function(req,res){

    Camp.updateCamp(req.params.id,req.body,function(err){

        if(err) return res.status(500).json(err);

        res.json({
            message:"Camp Updated Successfully"
        });

    });

};

exports.patchCamp=function(req,res){

    Camp.patchCamp(req.params.id,req.body,function(err){

        if(err) return res.status(500).json(err);

        res.json({
            message:"Camp Updated"
        });

    });

};

exports.deleteCamp=function(req,res){

    Camp.deleteCamp(req.params.id,function(err){

        if(err) return res.status(500).json(err);

        res.json({
            message:"Camp Deleted Successfully"
        });

    });

};