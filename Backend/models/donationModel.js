const db = require("../config/db");

// Get All Donations
exports.getDonations = function(callback){

    db.query("SELECT * FROM blood_donations", callback);

};

// Get Donation By ID
exports.getDonationById = function(id, callback){

    db.query(
        "SELECT * FROM blood_donations WHERE donation_id=?",
        [id],
        callback
    );

};

// Add Donation
exports.addDonation = function(donation, callback){

    db.query(

        `INSERT INTO blood_donations
        (donor_id,donation_date,quantity_ml,blood_group,collection_center,status)
        VALUES(?,?,?,?,?,?)`,

        [
            donation.donor_id,
            donation.donation_date,
            donation.quantity_ml,
            donation.blood_group,
            donation.collection_center,
            donation.status
        ],

        callback

    );

};

// Update Donation
exports.updateDonation = function(id, donation, callback){

    db.query(

        `UPDATE blood_donations
        SET
        donor_id=?,
        donation_date=?,
        quantity_ml=?,
        blood_group=?,
        collection_center=?,
        status=?
        WHERE donation_id=?`,

        [
            donation.donor_id,
            donation.donation_date,
            donation.quantity_ml,
            donation.blood_group,
            donation.collection_center,
            donation.status,
            id
        ],

        callback

    );

};

// Patch Donation
exports.patchDonation = function(id, data, callback){

    db.query(

        "UPDATE blood_donations SET ? WHERE donation_id=?",

        [
            data,
            id
        ],

        callback

    );

};

// Delete Donation
exports.deleteDonation = function(id, callback){

    db.query(

        "DELETE FROM blood_donations WHERE donation_id=?",

        [id],

        callback

    );

};