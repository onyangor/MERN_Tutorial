const mongoose = require('mongoose')
const { type } = require('node:os')

const goalSchema =mongoose.Schema({
    text:{
        type:String,
        required : [true, 'Please add a text value']
    }
},
{
    timestamps: true,
}
)
module.exports = mongoose.model('Goal', goalSchema)