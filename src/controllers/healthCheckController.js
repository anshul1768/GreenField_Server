const healthCheck=(req,res,next)=>{
    res.send("Hi, Server is healthy and ready to serve the request.")
    next();
}

export default healthCheck;