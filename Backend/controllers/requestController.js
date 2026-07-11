const Request = require("../models/requestModel");

// GET ALL
exports.getRequests = function(req,res){

    Request.getRequests(function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// GET BY ID
exports.getRequestById = function(req,res){

    Request.getRequestById(req.params.id,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// POST
exports.addRequest = function(req,res){

    Request.addRequest(req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Blood Request Added Successfully",

            id:result.insertId

        });

    });

};

// PUT
exports.updateRequest = function(req,res){

    Request.updateRequest(req.params.id,req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Blood Request Updated Successfully"

        });

    });

};

// PATCH
exports.patchRequest = function(req,res){

    Request.patchRequest(req.params.id,req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Blood Request Updated"

        });

    });

};

// DELETE
exports.deleteRequest = function(req,res){

    Request.deleteRequest(req.params.id,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Blood Request Deleted Successfully"

        });

    });

};