
function errorMiddleware (error,req,res,next){
    const message = error.message || "Something went wrong"
    const statusCode = error.statusCode || 500
    return res.status(statusCode).json({
        success:false,
        message
    })
}

module.exports = {errorMiddleware}