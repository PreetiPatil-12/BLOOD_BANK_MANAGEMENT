const mysql=require("mysql2");

const db=mysql.createConnection({

    host:"localhost",
    user:"root",
    password:"info123",
    database:"blood_bank"

});

db.connect(function(err){

    if(err){
        console.log(err);
        return;
    }

    console.log("Database Connected");

});

module.exports=db;