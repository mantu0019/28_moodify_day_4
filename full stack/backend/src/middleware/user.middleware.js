const jwt = require("jsonwebtoken");
const redis = require("../config/cache")



async function identifyUser(req, res, next) {
  const token = req.cookies.jwtToken;

  if (!token) {
    return res.status(401).json({
      message: "your have not any token",
    });
  }

  const isTokenBlackListed = await redis.get(token)
  if(isTokenBlackListed){
    return res.status(401).json({
        message:"token not provided in redis files"
    })
  }  

 

  try {
    const docode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = docode;
    next();
  } catch (err) {
    res.status(401).json({
      message: "you'r a  not valid token",
    });
  }
}

module.exports = identifyUser;
