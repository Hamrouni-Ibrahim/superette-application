# Superette App

A **small project**: a web app to manage a small supermarket (supérette). The interface and database are in French.

It is a first version, built for learning, and not meant for production.

## What it does

- Products and categories
- Suppliers and purchases
- Clients, sales and payments
- Stock movements and a dashboard (sales, revenue, low stock)
- Users and roles

## Stack

- **Frontend:** React, Vite, TypeScript
- **Backend:** Node.js, Express, TypeScript
- **Database:** Oracle

## Run it

1. Install the dependencies: `npm install`
2. Run `database/schema.sql` in Oracle SQL Developer.
3. Create a `.env` file at the project root:

```
ORACLE_USER=your_user
ORACLE_PASSWORD=your_password
ORACLE_CONNECTION_STRING=localhost:1521/XE
```

4. Start the server: `npm run dev -w server`
5. In a second terminal, start the client: `npm run dev -w client`

## Current limits

- No login screen: the API is not protected.
- Sales do not check the available stock.
- Editing or cancelling a sale does not correct the stock.
