const express = require("express");
const router = express.Router();

const Message = require("../models/message");

router.post("/", async (req, res) => {
    const message = await Message.create(req.body);
    res.json({
        success: true,
        message
    });
});

module.exports = router;