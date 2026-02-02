const mongoose =require('mongoose')

const contactSchema = new mongoose.Schema({
    name:{
        required:true,
        trim:true,
        type:String,
    },

    email:{
        required:true,
        trim:true,
        type:String,
    },

    message:{
        required:true,
        trim:true,
        type:String
    }
})

const contactModel = mongoose.model('contact', contactSchema )

module.exports = contactModel