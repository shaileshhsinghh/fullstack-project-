const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userschema = new mongoose.Schema({
    fullname : {
        type : String,
        required : [true, "Fullname should be present"],
        trim: true,
    },
    username: {
        type: String,
        required : [true, "username is required"],
        trim : true,
    },
    password: {
        type: String,
        required : [true, "password is required"],
        select: false,
        trim : true,
    },
    todo: {
        type: [mongoose.Schema.Types.ObjectId],
        ref : 'TodoCollection',
        default : []
    }
},{
    timestamps: true
});


userschema.pre('save', async function (next) {

    if (!this.isModified('password')) return ;

    this.password = await bcrypt.hash(this.password, 10);
});

userschema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};


module.exports = mongoose.model('UserCollection',userschema);