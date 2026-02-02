import App from './app';
import ExpenseRoutes from './routes/expense.routes';
import CategoryRoutes from './routes/category.routes';
import 'dotenv/config';

const app = new App([new ExpenseRoutes(), new CategoryRoutes()]);
app.startServer();
