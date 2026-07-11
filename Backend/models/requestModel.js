const db = require("../config/db");

// Get All Requests
exports.getRequests = function(callback){

    db.query("SELECT * FROM blood_requests", callback);

};

// Get Request By ID
exports.getRequestById = function(id, callback){

    db.query(
        "SELECT * FROM blood_requests WHERE request_id=?",
        [id],
        callback
    );

};

// Add Request
exports.addRequest = function(request, callback){

    db.query(

        `INSERT INTO blood_requests
        (hospital_id,blood_group,quantity_ml,request_date,priority,status)
        VALUES(?,?,?,?,?,?)`,

        [
            request.hospital_id,
            request.blood_group,
            request.quantity_ml,
            request.request_date,
            request.priority,
            request.status
        ],

        callback

    );

};

// Update Request
exports.updateRequest = function(id, request, callback){

    db.query(

        `UPDATE blood_requests
        SET
        hospital_id=?,
        blood_group=?,
        quantity_ml=?,
        request_date=?,
        priority=?,
        status=?
        WHERE request_id=?`,

        [
            request.hospital_id,
            request.blood_group,
            request.quantity_ml,
            request.request_date,
            request.priority,
            request.status,
            id
        ],

        callback

    );

};

// Patch Request
exports.patchRequest = function(id, data, callback){

    db.query(

        "UPDATE blood_requests SET ? WHERE request_id=?",

        [
            data,
            id
        ],

        callback

    );

};

// Delete Request
exports.deleteRequest = function(id, callback){

    db.query(

        "DELETE FROM blood_requests WHERE request_id=?",

        [id],

        callback

    );

};