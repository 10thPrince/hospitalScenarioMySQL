import express from "express";
import dotenv from 'dotenv';
import db from "./config/db.js";
import userRoutes from './routes/userRoutes.js';
import session from 'express-session';
import colors from '@colors/colors'
import departmentRoutes from './routes/departmentRoutes.js';
import postRoutes from './routes/postRoutes.js';
import cors from 'cors';

dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(
    session({
        secret: 'hospita_secret_101',
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            maxAge: 1000*60*60*2
        }
    })
)
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'App running Successful!'  
    })
})

app.use('/user', userRoutes);
app.use('/department', departmentRoutes);
app.use('/post', postRoutes);

app.listen(port, () => {
    console.log(colors.blue(`App running on port : ${port}`));
})

