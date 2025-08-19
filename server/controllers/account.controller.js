const { default: mongoose } = require("mongoose");
const User = require("../models/user");



// 1. Transfer Money
async function handleTransfer(req, res) {
    try {
        const { _id } = req.user

        const {to, amount} = req.body;
        if(!to || !amount) {
            return res.status(400).json({message: 'All fields are required.'});
        }


        // start session
        const session = await mongoose.startSession();
        session.startTransaction();


        // check sender account + it's balance
        const sender = await User.findOne({_id}).session(session);
        if(!sender) { 
            await session.abortTransaction();
            return res.status(400).json({message: 'Sender Account not found.'}) 
        }

        if(sender.balance < amount) { 
            await session.abortTransaction();
            return res.status(400).json({message: 'Insufficient Balance.'}) 
        }


        // check if receiver exists
        const receiver = await User.findOne({_id: to}).session(session);
        if(!receiver) { 
            await session.abortTransaction();
            return res.status(400).json({message: 'Incorrect account id.'}) 
        }

        // transfer Money
        sender.balance -= amount;
        receiver.balance += amount;
        await sender.save({ session });
        await receiver.save({ session });


        // Save + end session
        await session.commitTransaction();
        session.endSession();


        return res.status(200).json({message: 'Transfer successful.'});
    } catch(e) {
        res.status(500).json({ message: e.message || 'Internal Server Error' });
    }
}



// 2. find user accounts





module.exports = {
    handleTransfer,
}