const notfound = ( req , res, next)=>{
    const error = new Error(`${req.originalUrl} route doesn't exist`);
    res.status(404);
    next(error);
};

module.exports = notfound;