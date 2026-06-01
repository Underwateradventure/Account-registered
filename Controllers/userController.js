let userModel = require('../Model/userSchema');
const bcrypt = require('bcrypt');
const saltRounds = 10;



module.exports = register = async (req, res) => {

    if(Object.keys(req.body).length < 1){ //if there is an unusual data in req.body
        res.send("Are you using your head!? Not Json data");
    }else{
    // if the data in req.body is Json

//validation
let{email, lName, fName, password, confirmPassword} = req.body ;
//Error array - All validation error goes here
let err = {};


let regex = /^[a-zA-Z]{2,30}/

if(!regex.test(fName)) err.fNameErr = "Invalid first name";
if(!regex.test(lName)) err.lNameErr = "Invalid last name" ;
if(!email.toString().includes("@")) err.emailErr = "Invalid email";
if(!email.toString().includes(".")) err.emailErr = "Invalid email";


if(password.toString() !== confirmPassword){
    //err
    err.passwordErr = "password must be same as confirm password";
}

if(password.toString() == email){
    //err
    err.passwordErr = "passsword can't be same as email";
}

if(password.toString() < 8){
    //err
    err.passwordErr = "password must be over seven characters";
}

//check database to see if email already exist
let data = await userModel.findOne({email : email}).exec() ;
if(data){
    err.exist = "Email already exists" ;
}



//throw error if there is error
if(Object.keys(err).length > 0){
    //throw error
    res.send(err);
}else{
   
    //hash password
    password = bcrypt.hashSync(password, saltRounds);
    //console.log(hashPassword);

    //insert into database
    let aUser =  await userModel({
        email,
        fName,
        lName,
        password
    });
    //save
    try {
        aUser.save();
        res.send("Register recieved")
    } catch (error) {
        res.send("Unable to save data")
    }
}

    }

    

}



// login controller
module.exports = login = async(req, res) => {
    if(Object.keys(req.body).length < 1){
        res.send("Wrong data")
    }else{
    
    // 1 input from user
        let{email,password} = req.body ;
        //2 search database using email provided
        try{
            let aUser = await userModel.findOne({email}).exec();
            if(aUser){
                //action goes on
                //3 decrypting
                let match = await bcrypt.compare(password, aUser.password)

                //4 compare password
                if(match){
                    // creating a session variable
                    req.session.user = aUser;
                    //login success
                    res.send({msg : "Login successful", user : req.session.user})
                }else{
                    //invalid email/password
                    res.send("Invalid input")
                }


            }else{
                res.send("You must create an account")
            }
        }
        catch(err){
            console.log(err)
        }
    }
};

//logout
module.exports = logout =(req, res)=>{
    //destroy the session
    session.destroy(()=>{
        res.redirect("/")
    });
}


//let{email, password} = req.body;
    //     let aUser = await userModel.findOne({email});
    //     if(aUser){
    //         //compare password
    //         // Load hash from your password DB.
    // bcrypt.compare(myPlaintextPassword, hash).then(function(result) {
    // // result == true
    // });
    // bcrypt.compare(someOtherPlaintextPassword, hash).then(function(result) {
    // // result == false
    // });
