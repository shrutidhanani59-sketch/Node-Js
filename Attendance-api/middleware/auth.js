function auth(req , res , next){
    const token = req.headers.authorization;
    if(!token){
        res.json({
            msg : "token is Required"
        })
    }

    try{

    }catch(error){
        
    }
next();
}
export default auth;