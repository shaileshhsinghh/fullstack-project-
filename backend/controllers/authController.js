const User = require('../schema/userSchema');
const generatetoken = require('./JWTgenerator');

const registerUser = async (req, res, next) => {
    try {
        const { fullname, username, password } = req.body;

        const userExits = await User.findOne({ username });
        if (userExits) {
            res.status(400);
            throw new Error("User already exits");
        }

        const user = await User.create({ fullname, username, password });

        res.status(201).json({
            success: true,
        });
    } catch (err) {
        next(err);
    }
};

const loginUser = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ username }).select('+password');

        if (user && (await user.matchPassword(password))) {

            const userObject = user.toObject();
            delete userObject.password;

            res.json({
                success: true,
                token: generatetoken(user._id),
                user: userObject
            });
        } else {
            res.status(401);
            throw new Error("Invalid Username or password");
        }
    } catch (err) {
        next(err);
    }
};

module.exports = { registerUser, loginUser }