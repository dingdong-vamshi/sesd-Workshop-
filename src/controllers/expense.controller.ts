import { Response, Request } from 'express';
import ExpenseModel from '../models/expense.model';

class ExpenseController {
    async create(req: Request, res: Response): Promise<void> {
        try {
            const { title, amount, category, date, description, paymentMethod, tags } = req.body;

            if (!title || !amount || !category) {
                res.status(400).json({
                    success: false,
                    message: 'Title, amount, and category are required'
                });
                return;
            }

            const expense = await ExpenseModel.create({
                title,
                amount,
                category,
                date: date || new Date(),
                description,
                paymentMethod: paymentMethod || 'cash',
                tags: tags || []
            });

            res.status(201).json({
                success: true,
                message: 'Expense created successfully',
                data: { expense }
            });
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: 'Server error',
                error: error.message
            });
        }
    }

    async getById(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const expense = await ExpenseModel.findById(id);

            if (!expense) {
                res.status(404).json({
                    success: false,
                    message: 'Expense not found'
                });
                return;
            }

            res.status(200).json({
                success: true,
                message: 'Expense retrieved successfully',
                data: { expense }
            });
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: 'Server error',
                error: error.message
            });
        }
    }

    async getAll(req: Request, res: Response): Promise<void> {
        try {
            const {
                category,
                minAmount,
                maxAmount,
                startDate,
                endDate,
                paymentMethod,
                search,
                page = 1,
                limit = 10,
                sort = '-createdAt'
            } = req.query;

            const filters: any = {};

            if (category) filters.category = category;
            if (paymentMethod) filters.paymentMethod = paymentMethod;

            if (minAmount || maxAmount) {
                filters.amount = {};
                if (minAmount) filters.amount.$gte = Number(minAmount);
                if (maxAmount) filters.amount.$lte = Number(maxAmount);
            }

            if (startDate || endDate) {
                filters.date = {};
                if (startDate) filters.date.$gte = new Date(startDate as string);
                if (endDate) filters.date.$lte = new Date(endDate as string);
            }

            if (search) {
                filters.$text = { $search: search as string };
            }

            const pageNum = Math.max(1, Number(page));
            const limitNum = Math.min(100, Math.max(1, Number(limit)));
            const skip = (pageNum - 1) * limitNum;

            let sortField: any = { createdAt: -1 };
            if (sort) {
                const sortStr = sort as string;
                const field = sortStr.startsWith('-') ? sortStr.substring(1) : sortStr;
                const order = sortStr.startsWith('-') ? -1 : 1;
                sortField = { [field]: order };
            }

            const [expenses, total] = await Promise.all([
                ExpenseModel.find(filters).sort(sortField).skip(skip).limit(limitNum),
                ExpenseModel.countDocuments(filters)
            ]);

            const totalPages = Math.ceil(total / limitNum);

            res.status(200).json({
                success: true,
                message: 'Expenses retrieved successfully',
                data: {
                    expenses,
                    pagination: {
                        currentPage: pageNum,
                        pageSize: limitNum,
                        totalItems: total,
                        totalPages,
                        hasNextPage: pageNum < totalPages,
                        hasPreviousPage: pageNum > 1
                    }
                }
            });
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: 'Server error',
                error: error.message
            });
        }
    }

    async update(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const updateData = req.body;
            delete updateData._id;

            const expense = await ExpenseModel.findByIdAndUpdate(
                id,
                { $set: updateData },
                { new: true, runValidators: true }
            );

            if (!expense) {
                res.status(404).json({
                    success: false,
                    message: 'Expense not found'
                });
                return;
            }

            res.status(200).json({
                success: true,
                message: 'Expense updated successfully',
                data: { expense }
            });
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: 'Server error',
                error: error.message
            });
        }
    }

    async delete(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const expense = await ExpenseModel.findByIdAndDelete(id);

            if (!expense) {
                res.status(404).json({
                    success: false,
                    message: 'Expense not found'
                });
                return;
            }

            res.status(200).json({
                success: true,
                message: 'Expense deleted successfully'
            });
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: 'Server error',
                error: error.message
            });
        }
    }
}

export default new ExpenseController();
