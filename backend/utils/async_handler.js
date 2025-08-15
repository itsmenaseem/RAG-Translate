const { CustomError } = require("./custom_error")

function asyncHandler(fun){
    return async(req,res,next)=>{
            try {
                await fun(req,res,next)
            } catch (error) {
                next(new CustomError(error.message,error.status))
            }
    }
}

module.exports = {asyncHandler}