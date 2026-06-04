const dotenv = require('dotenv');
dotenv.config({path: './config.env'}); // load the variables before the app
const app = require('./app');



// console.log(process.env);

const port = process.env.PORT || 3000;
const server = app.listen(port, () => {
  console.log(`App running on port ${port}...`);
});