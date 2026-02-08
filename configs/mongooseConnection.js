const mongoose = require('mongoose');

const dataBaseUrl = 'mongodb://localhost:27017/chatapp';

function createConnection() {
    mongoose.connect(dataBaseUrl)
        .then(() => {
            console.log('Database connected')
        }).catch(err => {
            console.log(err)});
        
}

module.exports = createConnection;