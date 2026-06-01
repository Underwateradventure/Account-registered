module.exports = index = (req, res, next)=> {
  req.session.user = "tom";
  res.send({msg : "Welcome API!", user : req.session?.user});
  next ;
}