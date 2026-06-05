const errorhandler = (err,req,res,next)=>{
    const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

    res.status(statusCode);

    res.json({
        success:false,
        statusCode: statusCode,
        message: err.message || "Internal Server Error"
    });
};

module.exports = errorhandler;