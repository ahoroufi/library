const express = require('express');
const morgan = require('morgan');
const app = express();

app.use(morgan('dev'));
app.use(express.json());

const docRouter = require('./routes/docRoutes');
const userRouter = require('./routes/userRoutes');

app.use((req, res, next) => {
  console.log("Hello from the middleware!");
  next();
});

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});

app.use('/api/v1/docs', docRouter);
app.use('/api/v1/users', userRouter);

module.exports = app;

// server.on("error", (err) => {
//   console.error("Server failed to start:", err.message);
// });
