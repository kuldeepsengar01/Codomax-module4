require('dotenv').config();
const app = require('./src/app');
const ConnectDB = require('./src/database/database');

const port = process.env.PORT;

ConnectDB();

app.listen(port, ()=>{
    console.log(`Server Started On Port ${port}`);
})