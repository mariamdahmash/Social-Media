const User = require("../models/User");
const bcrypt = require("bcrypt");

const register = async (req, res) => {
  try {
    // Hashing password
    const salt = await bcrypt.genSalt(10);
    const hashpassword = await bcrypt.hash(req.body.password, salt);

    // take required data from front-end body and create new user
    const newUser = await new User({
      username: req.body.username,
      email: req.body.email,
      password: hashpassword,
    });
    //saave user
    const user = await newUser.save();
    res.status(200).json({ message: "created done", user });
  } catch (err) {
    res.status(500).json({ message: "fail", err: err.message });
  }
};

const login = async (req, res) => {
  try {
    const userExiste = await User.findOne({
      email: req.body.email,
    });

    if (!userExiste) {
      return res.status(404).json({
        message: "User not found register first",
      });
    }
    const validPassword = await bcrypt.compare(
      req.body.password,
      userExiste.password,
    );

    if (!validPassword) {
      return res.status(400).json({
        msg: "Wrong Password",
      });
    }
    res.status(200).json({
      msg: "login done",
      userExiste,
    });
  } catch (err) {
    res.status(500).json({
      message: "fail",
      err: err.message,
    });
  }
};

module.exports = {
  register,
  login,
};
