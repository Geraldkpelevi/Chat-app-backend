

// const signIn = (req, res) => {
//   const userCredintials = req.body;

//   User.find({ email: userCredintials.email })
//     .then((successData) => {
//       if (successData.length > 0) {
//         if (successData[0].password === userCredintials.password) {
//           res.send({ ok: true, result: "valid user", user: successData[0] });
//         } else {
//           throw Error("password incorrect ");
//         }
//       } else {
//         throw Error("email not found");
//       }
//     })
//     .catch((error) => {
//       res.send({ ok: false, error: error.message });
//     });
// };


// const createUser = (req, res) => {
//   const data = req.body;
//   const user = new User(data);
//   user
//     .save()
//     .then(() => {
//       res.send({ ok: true, result: "User created successfully" });
//     })
//     .catch((err) => {
//       res.send({ ok: false, result: "Error creating user" });
//       console.log(err);
//     });
// };


// module.exports = { signIn, createUser };