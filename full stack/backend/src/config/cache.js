const Redis = require("ioredis");

const redis = new Redis ({
    host:process.env.HOST,
    port:process.env.PORT,
    password:process.env.password
})

redis.on("connect",()=>{
    console.log("server is connected to redis")
})

redis.on("error",(err)=>{
    console.log("err something in redis connection",err)
})

module.exports = redis