const db = require("../config/db");

// Get All Inventory
exports.getInventory = function(callback){

    db.query("SELECT * FROM blood_inventory", callback);

};

// Get Inventory By ID
exports.getInventoryById = function(id, callback){

    db.query(
        "SELECT * FROM blood_inventory WHERE inventory_id=?",
        [id],
        callback
    );

};

// Add Inventory
exports.addInventory = function(inventory, callback){

    db.query(

        `INSERT INTO blood_inventory
        (donation_id,blood_group,quantity_ml,storage_location,expiry_date,status)
        VALUES(?,?,?,?,?,?)`,

        [
            inventory.donation_id,
            inventory.blood_group,
            inventory.quantity_ml,
            inventory.storage_location,
            inventory.expiry_date,
            inventory.status
        ],

        callback

    );

};

// Update Inventory
exports.updateInventory = function(id, inventory, callback){

    db.query(

        `UPDATE blood_inventory
        SET
        donation_id=?,
        blood_group=?,
        quantity_ml=?,
        storage_location=?,
        expiry_date=?,
        status=?
        WHERE inventory_id=?`,

        [
            inventory.donation_id,
            inventory.blood_group,
            inventory.quantity_ml,
            inventory.storage_location,
            inventory.expiry_date,
            inventory.status,
            id
        ],

        callback

    );

};

// Patch Inventory
exports.patchInventory = function(id, data, callback){

    db.query(

        "UPDATE blood_inventory SET ? WHERE inventory_id=?",

        [
            data,
            id
        ],

        callback

    );

};

// Delete Inventory
exports.deleteInventory = function(id, callback){

    db.query(

        "DELETE FROM blood_inventory WHERE inventory_id=?",

        [id],

        callback

    );

};