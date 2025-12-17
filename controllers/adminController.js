const User = require("../models/User");
const Message = require("../models/Message");
const Visit = require("../models/Visit");
const PDF = require("pdfkit");
const fs = require("fs");
const bcrypt = require("bcrypt");
module.exports = {
  async register(req, res){
    const hashed = await bcrypt.hash(req.body.password, 10);
    await User.create({ username: req.body.username, password: hashed });
    res.json({ msg: "User Created" })
  },
  async listUsers(req, res){
    const users = await User.find();
    res.json(users);
  },
  async stats(req, res){
    const visit = await Visit.find();
    const messages = await Message.find();
    const users = await User.countDocuments();
    res.json({ users, visits: visit, messages: messages.length });
  },
  pdfReport(req, res){
    const doc = new PDF();
    const file = `report-${Date.now()}.pdf`;
    doc.pipe(fs.createWriteStream(file));
    doc.fontSize(20).text("Site Report");
    doc.moveDown();
    doc.text("This PDF contains system statistics");
    doc.end();
    res.json({ file });
  }
};