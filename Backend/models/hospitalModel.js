const db = require("../config/db");

// Get All Hospitals
exports.getHospitals = function(callback){

    db.query("SELECT * FROM hospitals", callback);

};

// Get Hospital By ID
exports.getHospitalById = function(id, callback){

    db.query(
        "SELECT * FROM hospitals WHERE hospital_id=?",
        [id],
        callback
    );

};

// Add Hospital
exports.addHospital = function(hospital, callback){

    db.query(

        `INSERT INTO hospitals
        (hospital_name,contact_person,phone,email,address)
        VALUES(?,?,?,?,?)`,

        [
            hospital.hospital_name,
            hospital.contact_person,
            hospital.phone,
            hospital.email,
            hospital.address
        ],

        callback

    );

};

// Update Hospital
exports.updateHospital = function(id, hospital, callback){

    db.query(

        `UPDATE hospitals
        SET
        hospital_name=?,
        contact_person=?,
        phone=?,
        email=?,
        address=?
        WHERE hospital_id=?`,

        [
            hospital.hospital_name,
            hospital.contact_person,
            hospital.phone,
            hospital.email,
            hospital.address,
            id
        ],

        callback

    );

};

// Patch Hospital
exports.patchHospital = function(id, data, callback){

    db.query(

        "UPDATE hospitals SET ? WHERE hospital_id=?",

        [
            data,
            id
        ],

        callback

    );

};

// Delete Hospital
exports.deleteHospital = function(id, callback){

    db.query(

        "DELETE FROM hospitals WHERE hospital_id=?",

        [id],

        callback

    );

};