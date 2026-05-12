const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const PrincipalModel = new Schema({
    prId : Number,
    prName : String
});

const Principal = mongoose.model('Principal', PrincipalModel);

module.exports = Principal;