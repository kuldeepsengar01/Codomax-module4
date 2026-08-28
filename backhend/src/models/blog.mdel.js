const mongoose = require('mongoose');

const BlogSchema = mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true
    },
    content:{
        type:String,
        required:true,
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true
    }
},
{
    timestamps:true
}
)

const BlogModel = mongoose.model('blogs',BlogSchema);

module.exports = BlogModel;