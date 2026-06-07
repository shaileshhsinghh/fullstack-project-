const jwt = require('jsonwebtoken');
const User = require('../schema/userSchema');

const Authorisation = async (req, res, next) => {

    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ success: false, message: "No token provided" });
    }

    try {
        const decoded =  jwt.verify(token, process.env.JWT_SECRET); // no await needed, it's sync

        const userId = decoded.id;

        if (!userId) {
            return res.status(401).json({ success: false, message: "Invalid token" });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        req.user = user; 
        next();         

    } catch (error) {
        return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
}

module.exports = Authorisation;