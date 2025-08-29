import express from 'express';
import cors from 'cors';
import connectDB from './db.js';       // db.js in same folder
import routes from './route.js';       // route.js in same folder
import dotenv from 'dotenv';

dotenv.config();


const app = express();

// Enable CORS for React dev server
app.use(cors({
  origin: 'http://localhost:5173', // React app URL
  methods: ['GET', 'POST'],
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Use all routes from route.js
app.use("/", routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});
