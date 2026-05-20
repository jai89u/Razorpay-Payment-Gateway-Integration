const express = require("express");
const app = express();
const dotenv = require('dotenv');
dotenv.config();

// mongooose
const mongooose = require("mongoose");
// const razorpay = require("razorpay");
const crypto = require("crypto");
const Razorpay = require("razorpay");
const Payment = require("./models/Payment");

// MiddleWare
app.use(express.json());
app.use(express.static("public"));


// Port
const PORT = process.env.PORT || 5000;



// mongoDB connect
mongooose
  .connect(process.env.DATABASE_URL)
  .then(() => {
    console.log("Database connection Successfull");
  })
  .catch((err) => {
    console.log("Problem while connecting DB");
    // process.exit(1);
  });


// Razorpay instance

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Home Route

app.get("/", (req, res) => {
  res.send("Server Running");
});

// Create order
app.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;
    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: "reciept_1",
    };

    const order = await razorpay.orders.create(options);
    res.json({
      success: true,
      order,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
});

// Verify Payment

app.post("/verify-payment", async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      amount,
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;
const expectedSignature = crypto
  .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
  .update(body.toString())
  .digest("hex");

      const isAuthentic = expectedSignature===razorpay_signature;

      if(isAuthentic){
        await Payment.create({
            amount,
            orderId:razorpay_order_id,
            paymentId:razorpay_payment_id,
            signature:razorpay_signature,
            status:"Success"
        });

        console.log(isAuthentic);

        res.json({
            success:true,
            message:"Payment Successfull"
        });
      }else{
        res.status(400).json({
            success:false,
            message:"Payment Failed"
        })
      }

  } catch (err) {
    res.status(500).json({
        success:false,
        message:err.message
    })
  }
});


// Payment History

app.get("/payment",async(req,res)=>{
    try{

        const payments = await Payment.find().sort({createdAt:-1})
    res.json(payments);
    
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:err.message,
        })

    }
});

// Start Server
app.listen(PORT,()=>{
    console.log("App is running on PORT",PORT)
})
