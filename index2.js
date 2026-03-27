let express = require("express");
let app = express();
let jwt = require("jsonwebtoken");
const JWT_SECRET = "secret";

app.use(express.json());

let users = [];

app.get("/", function (req, res) {
  res.sendFile(__dirname + "/public/index.html");
});

app.get("/userInfo", function (req, res) {
  let token = req.headers.token;
  let decodedUser = jwt.verify(token, JWT_SECRET);
  let foundUser = users.find((user) => user.username == decodedUser.username);
  if (foundUser) {
    res.json({
        username: foundUser.username,
        password: foundUser.password,
    });
  } else {
    res.json({
      data: "",
    });
  }
});

app.post("/signup", function (req, res) {
  let { username, password } = req.body;
  users.push({
    username,
    password,
  });
  res.json({ message: "you are signed up" });
});

app.post("/signin", function (req, res) {
  let { username, password } = req.body;
  let founduser = users.find(
    (user) => user.username == username && user.password == password,
  );
  if (founduser) {
    let token = jwt.sign(
      {
        username,
      },
      JWT_SECRET,
    );
    res.send(token);
  } else {
    res.json({
      message: "Please enter correct credientials",
    });
  }
});

app.post("/logout", function (req, res) {
  if (req.headers.token) {
    res.json({
      message: "You are logged out",
    });
  } else {
    res.json({
      message: "You are already logged out",
    });
  }
});

app.listen(3000);
