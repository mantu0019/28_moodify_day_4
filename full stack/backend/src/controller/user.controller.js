const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const redis = require("../config/cache");

async function registerController(req, res) {
  const { username, email, password } = req.body;

  const isEamilExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isEamilExists) {
    return res.status(409).json({
      message: "user already exists",
    });
  }

  const passwordHashConvert = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: passwordHashConvert,
  });

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: "3d" },
  );

  res.cookie("jwtToken", token);

  res.status(201).json({
    message: "user register successfully",
    user,
  });
}

async function loginController(req, res) {
  const { username, email, password } = req.body;

  const user = await userModel.findOne({
    $or: [{ username }, { email }],
  }).select("+password");

  if (!user) {
    return res.status(400).json({
      message: "user not found",
    });
  }

  const passwordCheck = await bcrypt.compare(password, user.password);

  if (!passwordCheck) {
    return res.status(400).json({
      message: "your password invalid",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: "3d" },
  );

  res.cookie("jwtToken", token);

  res.status(200).json({
    message: "you'r logged In",
  });
}

async function getMeController(req, res) {
  const userId = req.user.id;

  const user = await userModel.findById(userId);
  res.status(200).json({
    message: "user data fatched successfully",
    user,
  });
}

async function logoutController(req, res) {
  try {
    const token = req.cookies?.jwtToken;

    if (!token) {
      return res.status(400).json({
        message: "you have not token for logout",
      });
    }

    res.clearCookie("jwtToken");

    await redis.set(token, Date.now().toString(),"EX",60*60);
    res.status(200).json({
      message: "you are logout successfully",
    });
  } catch (err) {
    return res.status(500).json({
      message: "logout failed",
    });
  }
}

module.exports = {
  registerController,
  loginController,
  getMeController,
  logoutController,
};
