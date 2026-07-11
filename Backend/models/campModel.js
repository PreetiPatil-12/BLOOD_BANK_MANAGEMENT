const db=require("../config/db");

exports.getCamps=function(callback){

    db.query("SELECT * FROM blood_camps",callback);

};

exports.getCampById=function(id,callback){

    db.query(
        "SELECT * FROM blood_camps WHERE camp_id=?",
        [id],
        callback
    );

};

exports.addCamp=function(camp,callback){

    db.query(

        `INSERT INTO blood_camps
        (camp_name,location,camp_date,organizer,expected_donors)
        VALUES(?,?,?,?,?)`,

        [
            camp.camp_name,
            camp.location,
            camp.camp_date,
            camp.organizer,
            camp.expected_donors
        ],

        callback

    );

};

exports.updateCamp=function(id,camp,callback){

    db.query(

        `UPDATE blood_camps
        SET
        camp_name=?,
        location=?,
        camp_date=?,
        organizer=?,
        expected_donors=?
        WHERE camp_id=?`,

        [
            camp.camp_name,
            camp.location,
            camp.camp_date,
            camp.organizer,
            camp.expected_donors,
            id
        ],

        callback

    );

};

exports.patchCamp=function(id,data,callback){

    db.query(

        "UPDATE blood_camps SET ? WHERE camp_id=?",

        [data,id],

        callback

    );

};

exports.deleteCamp=function(id,callback){

    db.query(

        "DELETE FROM blood_camps WHERE camp_id=?",

        [id],

        callback

    );

};