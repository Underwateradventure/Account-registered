module.exports = dashboard = (req, res, next)=> {
 //check if admin
 if(req.session?.user?.role == "admin"){
    res.send({msg : "Welcome API!", user : req.session?.user});
 }else{
    res.send("Unauthorised access");
 }
}