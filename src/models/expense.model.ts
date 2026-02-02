import mongoose, { Schema } from 'mongoose';
import { IExpense } from '../utils/expense.interface';

const ExpenseSchema = new Schema<IExpense>(
    {
        title: {
            type: String,
            required: [true, 'Title is required'],
            trim: true,
            minlength: 3
        },
        amount: {
            type: Number,
            required: [true, 'Amount is required'],
            min: 0.01
        },
        category: {
            type: String,
            required: [true, 'Category is required'],
            trim: true,
            index: true
        },
        date: {
            type: Date,
            required: true,
            default: Date.now,
            index: true
        },
        description: {
            type: String,
            trim: true
        },
        paymentMethod: {
            type: String,
            enum: ['cash', 'card', 'upi', 'other'],
            default: 'cash'
        },
        tags: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

ExpenseSchema.index({ date: -1 });
ExpenseSchema.index({ category: 1 });
ExpenseSchema.index({ title: 'text', description: 'text' });

export default mongoose.model<IExpense>('Expense', ExpenseSchema);
