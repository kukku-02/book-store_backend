//jwt used for  token verification
const jwt=require('jsonwebtoken')
const jwtMiddleware=(req,res,next)=>{
    console.log("inside jwt middleware");
    console.log(req.headers.authorization.slice(7));
    try{
        const token=req.headers.authorization.slice(7)
        const jwtVerification=jwt.verify(token,process.env.jwtKey)
        console.log(jwtVerification);  //{ userMail: 'manu@gmail.com', role: 'BookStore User', iat: 1766402759 }-this is payload
        req.payload=jwtVerification.userMail
        req.role=jwtVerification.role
        if(req.role=="Admin"){
               next()
        }else{
             res.status(403).json("autharization error - only admin can access")
        }
    }catch(err){
        res.status(402).json("autharization error"+err)
    }

    

}
module.exports=jwtMiddleware 