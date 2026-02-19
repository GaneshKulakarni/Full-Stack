const express = require('express')
const mongoose = require('mongoose')
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());
// connect to MongoDB
mongoose.connect('mongodb://localhost:27017/mydb',
    { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));





//user schema
const UserSchema = new mongoose.Schema({
    username: String,
    email: String,
    password: String
});



const User = mongoose.model('User', UserSchema);

//Register a user
app.post('/register', async (req, res) => {
    try {
        const user = new User(req.body);
        const savedUser = await user.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error: error.message });
    }
});
//Login a user(POST)
app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username });

        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }

        // password check
        if (user.password !== password) {
            return res.status(400).json({ message: 'Invalid password' });
        }

        // success
        res.json({ message: 'Login successful', user });

    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error: error.message });
    }
});

//Get all users(GET)

app.get('/users', async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users details' });
    }
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));