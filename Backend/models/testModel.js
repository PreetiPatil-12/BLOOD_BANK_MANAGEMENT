const db = require("../config/db");

// Get All Tests
exports.getTests = function(callback){

    db.query("SELECT * FROM blood_tests", callback);

};

// Get Test By ID
exports.getTestById = function(id, callback){

    db.query(
        "SELECT * FROM blood_tests WHERE test_id=?",
        [id],
        callback
    );

};

// Add Test
exports.addTest = function(test, callback){

    db.query(

        `INSERT INTO blood_tests
        (donation_id,test_date,hiv_result,hepatitis_result,malaria_result,overall_status)
        VALUES(?,?,?,?,?,?)`,

        [
            test.donation_id,
            test.test_date,
            test.hiv_result,
            test.hepatitis_result,
            test.malaria_result,
            test.overall_status
        ],

        callback

    );

};

// Update Test
exports.updateTest = function(id, test, callback){

    db.query(

        `UPDATE blood_tests
        SET
        donation_id=?,
        test_date=?,
        hiv_result=?,
        hepatitis_result=?,
        malaria_result=?,
        overall_status=?
        WHERE test_id=?`,

        [
            test.donation_id,
            test.test_date,
            test.hiv_result,
            test.hepatitis_result,
            test.malaria_result,
            test.overall_status,
            id
        ],

        callback

    );

};

// Patch Test
exports.patchTest = function(id, data, callback){

    db.query(

        "UPDATE blood_tests SET ? WHERE test_id=?",

        [
            data,
            id
        ],

        callback

    );

};

// Delete Test
exports.deleteTest = function(id, callback){

    db.query(

        "DELETE FROM blood_tests WHERE test_id=?",

        [id],

        callback

    );

};