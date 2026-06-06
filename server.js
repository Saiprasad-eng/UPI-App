const express = require('express');
const cors = require('cors');
const app = express();
const db = require('./db');

app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
    res.send('UPI App Backend Running');
});

app.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if (err) {
            res.status(500).json(err);
            return;
        }
        res.json(results);
    });
});

// PASTE HERE 👇
app.post('/transfer', (req, res) => {
    const { sender, receiver, amount } = req.body;

    db.query(
        'SELECT balance FROM users WHERE upi_id = ?',
        [sender],
        (err, result) => {

            if (err) return res.status(500).json(err);

            if (result.length === 0) {
                return res.status(404).json({
                    message: 'Sender not found'
                });
            }

            if (result[0].balance < amount) {
                return res.status(400).json({
                    message: 'Insufficient Balance'
                });
            }

            db.query(
                'UPDATE users SET balance = balance - ? WHERE upi_id = ?',
                [amount, sender],
                (err) => {

                    if (err) return res.status(500).json(err);

                    db.query(
                        'UPDATE users SET balance = balance + ? WHERE upi_id = ?',
                        [amount, receiver],
                        (err) => {

                            if (err) return res.status(500).json(err);
db.query(
    'INSERT INTO transactions(sender, receiver, amount) VALUES (?, ?, ?)',
    [sender, receiver, amount]
);

                            res.json({
                                message: 'Transfer Successful'
                            });
                        }
                    );
                }
            );
        }
    );
});
app.get('/balance/:upiId', (req, res) => {

    db.query(
        'SELECT balance FROM users WHERE upi_id = ?',
        [req.params.upiId],
        (err, result) => {

            if (err) return res.status(500).json(err);

            if (result.length === 0) {
                return res.status(404).json({
                    message: 'User not found'
                });
            }

            res.json(result[0]);
        }
    );

});
app.get('/transactions', (req, res) => {

    db.query(
        'SELECT * FROM transactions ORDER BY created_at DESC',
        (err, result) => {

            if (err) return res.status(500).json(err);

            res.json(result);
        }
    );

});
app.get('/transactions', (req, res) => {
    db.query(
        'SELECT * FROM transactions ORDER BY id DESC',
        (err, results) => {

            if (err) return res.status(500).json(err);

            res.json(results);
        }
    );
});
app.get('/transactions', (req, res) => {

    db.query(
        'SELECT * FROM transactions ORDER BY id DESC',
        (err, results) => {

            if (err) return res.status(500).json(err);

            res.json(results);
        }
    );

});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

