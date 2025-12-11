const mongoose = require('mongoose');
// 1.connect to mongodb
mongoose.connect('mongodb://localhost:27017/mydb')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));

// 2.create a schema
const StudentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

//3.create a model
const Student =mongoose.model('Student',StudentSchema);

// 4.insert a document
async function createStudent() {
    const s = new Student({
        name: 'Alice',
        age: 22,
        course: 'Computer Science'
    });
    const result = await s.save();
    console.log('Student Created:', result.toObject());
}
createStudent();