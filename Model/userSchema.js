const { default: mongoose } = require("mongoose");

let userSchema = mongoose.Schema({
    id :{type : mongoose.Schema.Types.ObjectId} ,
    fName : String,
    lName : String,
    email : String,
    password: String,
    role : String,
    createdAt : {type : Date, default : Date.now()}
});

let userModel = mongoose.model('User', userSchema);
module.exports = userModel ;