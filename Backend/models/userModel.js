const db=require("../config/db");


// Get All Users

exports.getUsers=function(callback){

    db.query("SELECT * FROM users",callback);

};


// Get User By Id

exports.getUserById=function(id,callback){

    db.query(

        "SELECT * FROM users WHERE user_id=?",

        [id],

        callback

    );

};


// Add User

exports.addUser=function(user,callback){

    db.query(

        `INSERT INTO users
        (username,password,role,email,status)
        VALUES(?,?,?,?,?)`,

        [
            user.username,
            user.password,
            user.role,
            user.email,
            user.status
        ],

        callback

    );

};


// Update User

exports.updateUser=function(id,user,callback){

    db.query(

        `UPDATE users
        SET
        username=?,
        password=?,
        role=?,
        email=?,
        status=?
        WHERE user_id=?`,

        [
            user.username,
            user.password,
            user.role,
            user.email,
            user.status,
            id
        ],

        callback

    );

};


// Patch User

exports.patchUser=function(id,data,callback){

    db.query(

        "UPDATE users SET ? WHERE user_id=?",

        [
            data,
            id
        ],

        callback

    );

};


// Delete User

exports.deleteUser=function(id,callback){

    db.query(

        "DELETE FROM users WHERE user_id=?",

        [id],

        callback

    );

};