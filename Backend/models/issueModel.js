const db=require("../config/db");

// Get All Issues
exports.getIssues=function(callback){

    db.query("SELECT * FROM blood_issues",callback);

};

// Get Issue By Id
exports.getIssueById=function(id,callback){

    db.query(
        "SELECT * FROM blood_issues WHERE issue_id=?",
        [id],
        callback
    );

};

// Add Issue
exports.addIssue=function(issue,callback){

    db.query(

        `INSERT INTO blood_issues
        (request_id,inventory_id,issue_date,quantity_ml,issued_by)
        VALUES(?,?,?,?,?)`,

        [
            issue.request_id,
            issue.inventory_id,
            issue.issue_date,
            issue.quantity_ml,
            issue.issued_by
        ],

        callback

    );

};

// Update Issue
exports.updateIssue=function(id,issue,callback){

    db.query(

        `UPDATE blood_issues
        SET
        request_id=?,
        inventory_id=?,
        issue_date=?,
        quantity_ml=?,
        issued_by=?
        WHERE issue_id=?`,

        [
            issue.request_id,
            issue.inventory_id,
            issue.issue_date,
            issue.quantity_ml,
            issue.issued_by,
            id
        ],

        callback

    );

};

// Patch Issue
exports.patchIssue=function(id,data,callback){

    db.query(

        "UPDATE blood_issues SET ? WHERE issue_id=?",

        [data,id],

        callback

    );

};

// Delete Issue
exports.deleteIssue=function(id,callback){

    db.query(

        "DELETE FROM blood_issues WHERE issue_id=?",

        [id],

        callback

    );

};