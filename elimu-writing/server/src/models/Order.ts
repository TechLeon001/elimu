import mongoose, { Document, Schema } from 'mongoose';

export interface IOrder extends Document {
    clientId: mongoose.Types.ObjectId;
    writerId: mongoose.Types.ObjectId;
    title: string;
    description: string;
    status: 'pending' | 'in-progress' | 'completed' | 'canceled';
    createdAt: Date;
    updatedAt: Date;
}

const OrderSchema: Schema = new Schema({
    clientId: {
        type: mongoose.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    writerId: {
        type: mongoose.Types.ObjectId,
        ref: 'User'
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed', 'canceled'],
        default: 'pending'
    },
}, {
    timestamps: true
});

const Order = mongoose.model<IOrder>('Order', OrderSchema);

export default Order;