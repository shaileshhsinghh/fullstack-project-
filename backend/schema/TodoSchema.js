const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    title:{
        type: String,
        required: [true, "Title is required"],
        trim:true,
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        trim: true
    },
    createdBy : {
        type : mongoose.Schema.Types.ObjectId,
        ref: 'UserCollection',
        required : true
    }
},{
    timestamps: true
});

module.exports = mongoose.model('Todocollection',todoSchema);