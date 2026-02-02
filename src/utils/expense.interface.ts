import { Document } from 'mongoose';

export interface IExpense extends Document {
    title: string;
    amount: number;
    category: string;
    date: Date;
    description?: string;
    paymentMethod: 'cash' | 'card' | 'upi' | 'other';
    tags?: string[];
    createdAt: Date;
    updatedAt: Date;
}

export interface ICategory extends Document {
    name: string;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface ExpenseQueryFilters {
    category?: string;
    minAmount?: number;
    maxAmount?: number;
    startDate?: Date;
    endDate?: Date;
    paymentMethod?: string;
    search?: string;
}

export interface PaginationOptions {
    page: number;
    limit: number;
    sort?: string;
}
