// express is used to fast the application 

const express = require('express');
const app = express();
 
app.use(express.json());// to create a express file

let users=[{id:1,name:"Ashif"}];

// GET all users
app.get('/users', (req, res) => {
    res.json(users);
});    

// Post a users
app.post('/users', (req, res) => {
    const newUser = req.body;
    users.push(newUser);
    res.json(newUser);
});
// GET user by ID or port number access

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});