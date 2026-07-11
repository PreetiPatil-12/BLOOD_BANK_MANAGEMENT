const Test = require("../models/testModel");

// GET ALL
exports.getTests = function(req,res){

    Test.getTests(function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// GET BY ID
exports.getTestById = function(req,res){

    Test.getTestById(req.params.id,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// POST
exports.addTest = function(req,res){

    Test.addTest(req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Blood Test Added Successfully",

            id:result.insertId

        });

    });

};

// PUT
exports.updateTest = function(req,res){

    Test.updateTest(req.params.id,req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Blood Test Updated Successfully"

        });

    });

};

// PATCH
exports.patchTest = function(req,res){

    Test.patchTest(req.params.id,req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Blood Test Updated"

        });

    });

};

// DELETE
exports.deleteTest = function(req,res){

    Test.deleteTest(req.params.id,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Blood Test Deleted Successfully"

        });

    });

};