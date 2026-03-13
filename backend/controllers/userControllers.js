import bcrypt from 'bcryptjs';
import db from '../config/db.js';

export const adminLogin = (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all required Fields!"
            })
        }
        // check if exist
        const q = `SELECT * FROM users WHERE username = ?`;
        db.query(q, [username], async (err, result) => {
            if (err) {
                return res.status(400).json({
                    success: false,
                    data: err
                })
            }
            if (result.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Admin Not Found!'
                })
            }
            const user = result[0];

            const match = password == user.password ? true : false;

            if (match == false) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid Password!'
                })
            }

            req.session.admin = {
                id: user.userID,
                username: user.username
            }

            res.status(200).json({
                success: true,
                message: "Admin Logged In Successfully",
                admin: req.session.admin
            })
        })


    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "System Error"
        })
    }
}

export const adminLogout = (req, res) => {
    try {
        req.session.destroy((err) => {
            if(err){
                return res.status(400).json({
                    success: false,
                    message: "Logout Failed!"
                })
            }

            res.clearCookie('connect.sid');

            res.status(200).json({
                success: true,
                message: 'User Logged out Successfully'
            })
        })
    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "System Error"
        })
    }
}