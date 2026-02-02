import { Response, Request } from 'express';
import CategoryModel from '../models/category.model';
import ExpenseModel from '../models/expense.model';

class CategoryController {
    async create(req: Request, res: Response): Promise<void> {
        try {
            const { name, description } = req.body;

            if (!name) {
                res.status(400).json({
                    success: false,
                    message: 'Category name is required'
                });
                return;
            }

            const category = await CategoryModel.create({
                name,
                description
            });

            res.status(201).json({
                success: true,
                message: 'Category created successfully',
                data: { category }
            });
        } catch (error: any) {
            if (error.code === 11000) {
                res.status(409).json({
                    success: false,
                    message: 'Category already exists'
                });
                return;
            }
            res.status(500).json({
                success: false,
                message: 'Server error',
                error: error.message
            });
        }
    }

    async getAll(req: Request, res: Response): Promise<void> {
        try {
            const categories = await CategoryModel.find().sort({ name: 1 });

            res.status(200).json({
                success: true,
                message: 'Categories retrieved successfully',
                data: {
                    categories,
                    count: categories.length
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

    async getById(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const category = await CategoryModel.findById(id);

            if (!category) {
                res.status(404).json({
                    success: false,
                    message: 'Category not found'
                });
                return;
            }

            res.status(200).json({
                success: true,
                message: 'Category retrieved successfully',
                data: { category }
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

            const category = await CategoryModel.findByIdAndUpdate(
                id,
                { $set: updateData },
                { new: true, runValidators: true }
            );

            if (!category) {
                res.status(404).json({
                    success: false,
                    message: 'Category not found'
                });
                return;
            }

            res.status(200).json({
                success: true,
                message: 'Category updated successfully',
                data: { category }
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
            const category = await CategoryModel.findById(id);

            if (!category) {
                res.status(404).json({
                    success: false,
                    message: 'Category not found'
                });
                return;
            }

            const expenseCount = await ExpenseModel.countDocuments({
                category: category.name
            });

            if (expenseCount > 0) {
                res.status(400).json({
                    success: false,
                    message: `Cannot delete category. It is used by ${expenseCount} expense(s)`
                });
                return;
            }

            await CategoryModel.findByIdAndDelete(id);

            res.status(200).json({
                success: true,
                message: 'Category deleted successfully'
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

export default new CategoryController();
