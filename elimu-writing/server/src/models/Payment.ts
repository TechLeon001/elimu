import mongoose, { Document, Schema } from 'mongoose';

export interface IPayment extends Document {
    amount: number;
    currency: string;
    method: string;
    status: string;
    transactionId: string;
    createdAt: Date;
    updatedAt: Date;
}

const PaymentSchema: Schema = new Schema({
    amount: {
        type: Number,
        required: true,
    },
    currency: {
        type: String,
        required: true,
    },
    method: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        required: true,
    },
    transactionId: {
        type: String,
        required: true,
        unique: true,
    },
}, {
    timestamps: true,
});

const Payment = mongoose.model<IPayment>('Payment', PaymentSchema);

export default Payment;