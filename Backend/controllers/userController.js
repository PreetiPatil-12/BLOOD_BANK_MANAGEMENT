const User=require("../models/userModel");


// GET ALL USERS

exports.getUsers=function(req,res){

    User.getUsers(function(err,result){

        if(err){

            return res.status(500).json(err);

        }

        res.json(result);

    });

};


// GET USER BY ID

exports.getUserById=function(req,res){

    User.getUserById(req.params.id,function(err,result){

        if(err){

            return res.status(500).json(err);

        }

        res.json(result);

    });

};


// ADD USER

exports.addUser=function(req,res){

    User.addUser(req.body,function(err,result){

        if(err){

            return res.status(500).json(err);

        }

        res.json({

            message:"User Added Successfully",

            id:result.insertId

        });

    });

};


// UPDATE USER

exports.updateUser=function(req,res){

    User.updateUser(req.params.id,req.body,function(err,result){

        if(err){

            return res.status(500).json(err);

        }

        res.json({

            message:"User Updated Successfully"

        });

    });

};


// PATCH USER

exports.patchUser=function(req,res){

    User.patchUser(req.params.id,req.body,function(err,result){

        if(err){

            return res.status(500).json(err);

        }

        res.json({

            message:"User Updated"

        });

    });

};


// DELETE USER

exports.deleteUser=function(req,res){

    User.deleteUser(req.params.id,function(err,result){

        if(err){

            return res.status(500).json(err);

        }

        res.json({

            message:"User Deleted"

        });

    });

};