const db = require("../config/db");

// Get All Donors
exports.getDonors = function(callback){

    db.query("SELECT * FROM donors", callback);

};

// Get Donor By ID
exports.getDonorById = function(id, callback){

    db.query(
        "SELECT * FROM donors WHERE donor_id=?",
        [id],
        callback
    );

};

// Add Donor
exports.addDonor = function(donor, callback){

    db.query(

        `INSERT INTO donors
        (donor_name,blood_group,dob,phone,email,address,last_donation_date,eligibility_status)
        VALUES(?,?,?,?,?,?,?,?)`,

        [
            donor.donor_name,
            donor.blood_group,
            donor.dob,
            donor.phone,
            donor.email,
            donor.address,
            donor.last_donation_date,
            donor.eligibility_status
        ],

        callback

    );

};

// Update Donor
exports.updateDonor = function(id, donor, callback){

    db.query(

        `UPDATE donors
        SET
        donor_name=?,
        blood_group=?,
        dob=?,
        phone=?,
        email=?,
        address=?,
        last_donation_date=?,
        eligibility_status=?
        WHERE donor_id=?`,

        [
            donor.donor_name,
            donor.blood_group,
            donor.dob,
            donor.phone,
            donor.email,
            donor.address,
            donor.last_donation_date,
            donor.eligibility_status,
            id
        ],

        callback

    );

};

// Patch Donor
exports.patchDonor = function(id, data, callback){

    db.query(

        "UPDATE donors SET ? WHERE donor_id=?",

        [
            data,
            id
        ],

        callback

    );

};

// Delete Donor
exports.deleteDonor = function(id, callback){

    db.query(

        "DELETE FROM donors WHERE donor_id=?",

        [id],

        callback

    );

};