// const express = require('express');
// const app = express();
// const db = require('./db');

// app.use(express.json());

// app.get('/', (req, res) => {
//   res.send('Performance Service is running');
// });

// // Example: Get all performance records
// app.get('/performance', (req, res) => {
//   db.query('SELECT * FROM performance', (err, results) => {
//     if (err) return res.status(500).json({ error: err });
//     res.json(results);
//   });
// });

// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => console.log(`Performance Service running on port ${PORT}`));
