import { Router } from 'express';
import { Routes } from '../utils/route.interface';
import categoryController from '../controllers/category.controller';

class CategoryRoutes implements Routes {
    public path = '/api/categories';
    public router = Router();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes(): void {
        this.router.post(this.path, categoryController.create.bind(categoryController));
        this.router.get(this.path, categoryController.getAll.bind(categoryController));
        this.router.get(`${this.path}/:id`, categoryController.getById.bind(categoryController));
        this.router.put(`${this.path}/:id`, categoryController.update.bind(categoryController));
        this.router.delete(`${this.path}/:id`, categoryController.delete.bind(categoryController));
    }
}

export default CategoryRoutes;
