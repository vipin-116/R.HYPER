const express = require('express');
const app = express();
const {MongoClient, ObjectId} = require('mongodb');

app.use(express.json());

// MongoDB connection URL and Database Name
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

async function main() {
    await client.connect();
    console.log('Connected successfully to MongoDB server');
    const db = client.db('mydb');
    const usersCollection = db.collection('users');

    // root route
    app.get('/', (req, res) => {
        res.send('Server running successfully');
    });

    // GET all users
    app.get('/users', async (req, res) => {
        const users = await usersCollection.find({}).toArray();
        res.json(users);
    });

    // GET user by ID
    app.get('/users/:id', async (req, res) => {
        const id = req.params.id;
        const user = await usersCollection.findOne({_id: new ObjectId(id)});
        res.json(user);
    });

    // POST a new user
    app.post('/users', async (req, res) => {
        const result = await usersCollection.insertOne(req.body);
        res.json(result);
    });

    //put-update full record for all  users
    app.put('/users/:id', async (req, res) => {
        const id = req.params.id;
        const result = await usersCollection.updateOne(
            {_id: new ObjectId(id)},
            {$set: req.body}
        );
        res.json(result);
    });

    //patch-update only selected fields
    app.patch("/users/:id",async(req,res)=>{
        const id=req.params.id;
        const result=await usersCollection.updateOne(
            {_id:new ObjectId(id)},
            { $set: req.body}
        );
        res.json(result);
    });
     //delete remove user
    app.delete('/users/:id', async (req, res) => {
        const id = req.params.id;
        const result = await usersCollection.deleteOne({_id: new ObjectId(id)});
        res.json(result);
    });


    // Start the server
    app.listen(3000, () => {
        console.log('Server is running on http://localhost:3000');
    });
}
main().catch(console.error);