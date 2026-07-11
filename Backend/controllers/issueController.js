const Issue=require("../models/issueModel");

exports.getIssues=function(req,res){

    Issue.getIssues(function(err,result){

        if(err) return res.status(500).json(err);

        res.json(result);

    });

};

exports.getIssueById=function(req,res){

    Issue.getIssueById(req.params.id,function(err,result){

        if(err) return res.status(500).json(err);

        res.json(result);

    });

};

exports.addIssue=function(req,res){

    Issue.addIssue(req.body,function(err,result){

        if(err) return res.status(500).json(err);

        res.json({
            message:"Blood Issued Successfully",
            id:result.insertId
        });

    });

};

exports.updateIssue=function(req,res){

    Issue.updateIssue(req.params.id,req.body,function(err){

        if(err) return res.status(500).json(err);

        res.json({
            message:"Issue Updated Successfully"
        });

    });

};

exports.patchIssue=function(req,res){

    Issue.patchIssue(req.params.id,req.body,function(err){

        if(err) return res.status(500).json(err);

        res.json({
            message:"Issue Updated"
        });

    });

};

exports.deleteIssue=function(req,res){

    Issue.deleteIssue(req.params.id,function(err){

        if(err) return res.status(500).json(err);

        res.json({
            message:"Issue Deleted Successfully"
        });

    });

};