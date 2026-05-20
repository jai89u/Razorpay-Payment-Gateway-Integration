const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({

    amount: Number,

    orderId: String,

    paymentId: String,

    signature: String,

    status: String

}, {
    timestamps: true
});

module.exports =
    mongoose.model("Payment", paymentSchema);