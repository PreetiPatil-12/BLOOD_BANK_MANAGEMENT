const db=require("../config/db");

// Get All Staff
exports.getStaff=function(callback){

    db.query("SELECT * FROM staff",callback);

};

// Get Staff By Id
exports.getStaffById=function(id,callback){

    db.query(
        "SELECT * FROM staff WHERE staff_id=?",
        [id],
        callback
    );

};

// Add Staff
exports.addStaff=function(staff,callback){

    db.query(

        `INSERT INTO staff
        (staff_name,designation,phone,email,user_id)
        VALUES(?,?,?,?,?)`,

        [
            staff.staff_name,
            staff.designation,
            staff.phone,
            staff.email,
            staff.user_id
        ],

        callback

    );

};

// Update Staff
exports.updateStaff=function(id,staff,callback){

    db.query(

        `UPDATE staff
        SET
        staff_name=?,
        designation=?,
        phone=?,
        email=?,
        user_id=?
        WHERE staff_id=?`,

        [
            staff.staff_name,
            staff.designation,
            staff.phone,
            staff.email,
            staff.user_id,
            id
        ],

        callback

    );

};

// Patch Staff
exports.patchStaff=function(id,data,callback){

    db.query(

        "UPDATE staff SET ? WHERE staff_id=?",

        [data,id],

        callback

    );

};

// Delete Staff
exports.deleteStaff=function(id,callback){

    db.query(

        "DELETE FROM staff WHERE staff_id=?",

        [id],

        callback

    );

};