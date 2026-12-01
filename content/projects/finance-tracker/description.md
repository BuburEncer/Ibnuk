Mobile app for tracking income and expenses, managing accounts and viewing transaction reports.

The app is built with React Native and Expo, using Redux Toolkit for state. It talks to a REST API written in Node.js and Express on top of MySQL. Users sign up and log in with JWT, and passwords are hashed with bcrypt.

Users keep several accounts such as cash, bank or e-wallet, and record income and expenses against them. Balances update automatically inside a database transaction whenever a transaction is added, edited or deleted.

Transaction history can be filtered by date, type, category and account. The report screen shows total income and expenses with a breakdown per category.
