const express = require("express");
const app = express();
const jwt = require("jsonwebtoken");
const JWT_SECRET = "asdfghjkklxcvbnm";

let users = [];

app.use(express.json());

function randomToken() {
  let token = "";
  let str = [
    ..."abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  ];
  for (let i = 0; i < 32; i++) {
    token += str[Math.floor(Math.random() * str.length)];
  }
  return token;
}

app.post("/signup", function (req, res) {
  if (req.body.username && req.body.password) {
    let { username, password } = req.body;
    users.push({
      username,
      password,
    });
    console.log(users);
    res.json({
      message: "You have signed up successfully.",
    });
  } else {
    console.log(users);
    res.json({
      msg: "send your username and password to signup",
    });
  }
});

app.post("/signin", function (req, res) {
  let { username } = req.body;
  if (users.find((u) => u.username == username)) {
    let token = jwt.sign({
      username: username
    }, JWT_SECRET);
    console.log(token);
    res.json({
      msg: "you have now your token",
    });
  } else {
    console.log(users);
    res.json({
      msg: "Please sign up first",
    });
  }
});

app.get("/me", function(req, res){
  let token = req.headers.token;
  let decodedUser = jwt.verify(token, JWT_SECRET);
  let user = users.find(u=> u.username == decodedUser.username);
  if(user){
    res.json({
      user
    });
  }else{
    res.json({
      msg: "invalid token"
    })
  }
})

app.listen(3000);
