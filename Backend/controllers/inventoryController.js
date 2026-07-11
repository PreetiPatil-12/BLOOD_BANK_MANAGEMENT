const Inventory = require("../models/inventoryModel");

// GET ALL
exports.getInventory = function(req,res){

    Inventory.getInventory(function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// GET BY ID
exports.getInventoryById = function(req,res){

    Inventory.getInventoryById(req.params.id,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// POST
exports.addInventory = function(req,res){

    Inventory.addInventory(req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Inventory Added Successfully",

            id:result.insertId

        });

    });

};

// PUT
exports.updateInventory = function(req,res){

    Inventory.updateInventory(req.params.id,req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Inventory Updated Successfully"

        });

    });

};

// PATCH
exports.patchInventory = function(req,res){

    Inventory.patchInventory(req.params.id,req.body,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Inventory Updated"

        });

    });

};

// DELETE
exports.deleteInventory = function(req,res){

    Inventory.deleteInventory(req.params.id,function(err,result){

        if(err)
            return res.status(500).json(err);

        res.json({

            message:"Inventory Deleted Successfully"

        });

    });

};