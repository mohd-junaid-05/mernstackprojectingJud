import ratelimit from '../config/upstash.js'

const rateLimiter = async (req, res, next) => {
    try {
        const { success } =   await ratelimit.limit("myLimit")
        console.log("we are good dfd")
        if(!success){
            return res.status(429).json({message: "too many request"})
            console.log("here we are good")
        }

        next()
    } catch (error) {
        console.error("errror in ratelimter :", error)
        next(error);
    }
}

export default rateLimiter