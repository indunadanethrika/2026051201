const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const port = 3011;
const host = 'localhost';

const uri = 'mongodb+srv://inethrika:1qaz2wsx@cluster0.rp5yq4p.mongodb.net/?appName=Cluster0';

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

const connect = async () => {
    try{
        await mongoose.connect(uri);
        console.log('connected to mongodb');
    }
    catch(error){
        console.log('db connection failed');
    }
};

connect();

const server = app.listen(port, host, () => {
    console.log(`connected to server port ${server.address().port}`);
})

const router = require('./router');

app.use('/api', router);