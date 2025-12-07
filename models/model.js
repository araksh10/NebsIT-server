const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const modelSchema = new Schema({
    title: String,
    noticeType: String,
    department: String,
    targetDepartment: String,
    employeeId: String,
    employeeName: String,
    position: String,
    publishDate: Date,
    publishedOn: String,
    noticeBody: String,
    status: String,
    isPublished: Boolean,
    createdAt: Date,
    updatedAt: Date,
});

module.exports = mongoose.model("model", modelSchema);