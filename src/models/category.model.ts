import mongoose, { Schema } from 'mongoose';
import { ICategory } from '../utils/expense.interface';

const CategorySchema = new Schema<ICategory>(
    {
        name: {
            type: String,
            required: [true, 'Category name is required'],
            trim: true,
            unique: true
        },
        description: {
            type: String,
            trim: true
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

export default mongoose.model<ICategory>('Category', CategorySchema);
