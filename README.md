# Expense Manager Backend

This is a backend application to manage expenses and categories.

Users can create expenses, view all expenses, update expense details, and delete expenses.
The system also supports filtering, pagination, sorting, and search to retrieve expenses efficiently.

## Features

Create an expense
Get all expenses
Get an expense by ID
Update an expense
Delete an expense
Manage categories

## Extra Features

Filter expenses by category, amount range, date range, and payment method
Full-text search across expense titles and descriptions
Pagination using page and limit
Sorting expenses by any field (amount, date, category)
Tag-based organization
Payment method tracking (cash, card, UPI, other)

## Tech Stack

Node.js
TypeScript
Express
MongoDB
Mongoose

## Project Structure

```
src/
├── controllers/
│   ├── expense.controller.ts
│   └── category.controller.ts
├── models/
│   ├── expense.model.ts
│   └── category.model.ts
├── routes/
│   ├── expense.routes.ts
│   └── category.routes.ts
├── utils/
│   ├── route.interface.ts
│   └── expense.interface.ts
├── app.ts
└── server.ts
```

## Getting Started

### Installation

Clone the repository:

```bash
git clone <your-repo-url>
cd expense-manager-backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the root directory:

```
MONGODB_URI=mongodb://localhost:27017/expense-manager
PORT=3000
```

### Running the Server

For development:

```bash
npm run dev
```

For production:

```bash
npm run build
npm start
```

## API Endpoints

### Expenses

- `POST /api/expenses` - Create a new expense
- `GET /api/expenses` - Get all expenses
- `GET /api/expenses/:id` - Get a specific expense
- `PUT /api/expenses/:id` - Update an expense
- `DELETE /api/expenses/:id` - Delete an expense

### Categories

- `POST /api/categories` - Create a new category
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get a specific category
- `PUT /api/categories/:id` - Update a category
- `DELETE /api/categories/:id` - Delete a category

### Query Parameters (GET /api/expenses)

- `category` - Filter by category name
- `minAmount` - Minimum expense amount
- `maxAmount` - Maximum expense amount
- `startDate` - Filter from this date (YYYY-MM-DD)
- `endDate` - Filter until this date (YYYY-MM-DD)
- `paymentMethod` - Filter by payment method (cash, card, upi, other)
- `search` - Full-text search in title and description
- `sort` - Sort field (prefix with `-` for descending, e.g., `-amount`)
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)

## Example Requests

Create an expense:

```bash
curl -X POST http://localhost:3000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"title":"Lunch","amount":250,"category":"Food","date":"2026-02-03"}'
```

Get expenses with filters:

```bash
curl "http://localhost:3000/api/expenses?category=Food&minAmount=100&maxAmount=500&sort=-amount"
```

Search expenses:

```bash
curl "http://localhost:3000/api/expenses?search=lunch&page=1&limit=10"
```

## License

ISC
