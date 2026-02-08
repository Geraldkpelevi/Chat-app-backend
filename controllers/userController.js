const User = require("../models/userModel");

const signIn = (req, res) => {
  const userCredintials = req.body;

  User.find({ email: userCredintials.email })
    .then((successData) => {
      if (successData.length > 0) {
        if (successData[0].password === userCredintials.password) {
          res.send({ ok: true, result: "valid user", user: successData[0] });
        } else {
          throw Error("password incorrect ");
        }
      } else {
        throw Error("email not found");
      }
    })
    .catch((error) => {
      res.send({ ok: false, error: error.message });
    });
};


const createUser = (req, res) => {
  const data = req.body;
  const user = new User(data);
  user
    .save()
    .then(() => {
      res.send({ ok: true, result: "User created successfully" });
    })
    .catch((err) => {
      res.send({ ok: false, result: "Error creating user" });
      console.log(err);
    });
};

const getAllUsers = (req, res) => {
    const loggedInUserId = req.query.id;
    User.find({ _id: { $ne: loggedInUserId } })
    .then((data)=>{
      if (data.length > 0) {
      res.send({ ok: true, result:data});
      } else {
        res.send({ ok: false, result: "No users found" });
      }
    })
    .catch((err)=>{
      res.send({ ok: false, result: "Error creating user" });
    });
    console.log(loggedInUserId);
};






const updateUser = (req, res) => {
  res.send("Update user");
};
const deleteUser = (req, res) => {
  res.send("Delete user");
};

const getUserById = (req, res) => {
  res.send("Get user by id");
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  signIn,
};
