var mysql = require('mysql');

var config = {
    host: 'localhost',
    user: 'root',
    password: 'system',
    database: 'node_pet_adoption',
    // port: 3306
};

var connection = mysql.createConnection(config);
connection.connect((error) => {
    if (error) {
        console.log(error.message);
    }
    else {
        console.log("database connected");
    }
});

module.exports = connection;