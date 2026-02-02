import { Router } from 'express';
import { Routes } from '../utils/route.interface';
import expenseController from '../controllers/expense.controller';

class ExpenseRoutes implements Routes {
    public path = '/api/expenses';
    public router = Router();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes(): void {
        this.router.post(this.path, expenseController.create.bind(expenseController));
        this.router.get(this.path, expenseController.getAll.bind(expenseController));
        this.router.get(`${this.path}/:id`, expenseController.getById.bind(expenseController));
        this.router.put(`${this.path}/:id`, expenseController.update.bind(expenseController));
        this.router.delete(`${this.path}/:id`, expenseController.delete.bind(expenseController));
    }
}

export default ExpenseRoutes;
