const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = 'data.json';

app.use(bodyParser.json());
app.use(express.static('public'));

// Load data
const loadData = () => {
    if (fs.existsSync(DATA_FILE)) {
        return JSON.parse(fs.readFileSync(DATA_FILE));
    }
    return { accounts: [], transactions: [] };
};

// Save data
const saveData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// API Endpoints
app.post('/api/accounts', (req, res) => {
    const data = loadData();
    const account = req.body;
    data.accounts.push(account);
    saveData(data);
    res.status(201).send(account);
});

app.get('/api/accounts', (req, res) => {
    const data = loadData();
    res.send(data.accounts);
});

app.post('/api/transactions', (req, res) => {
    const data = loadData();
    const transaction = req.body;
    data.transactions.push(transaction);
    saveData(data);
    res.status(201).send(transaction);
});

app.get('/api/transactions', (req, res) => {
    const data = loadData();
    res.send(data.transactions);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
