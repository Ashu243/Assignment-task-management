const { default: mongoose } = require("mongoose");

const taskSchema = mongoose.Schema({
    title: {
        type: String,
        required: [true, "title is required"],
        trim: true
    },
    description: {
        type: String,
        required: [true, "description is required"],
        trim: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    status: {
        type: String,
        enum: ["pending", "in-progress", "completed"]
    }

},
{
    timestamps: true
})

const Task = mongoose.model("Task", taskSchema)
module.exports = Task