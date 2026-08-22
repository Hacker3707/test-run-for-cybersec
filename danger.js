// File: dangerous.js
const express = require('express');
const app = express();

app.get('/run-code', (req, res) => {
    // 1. SOURCE: Dữ liệu chưa tin cậy từ query parameter "code"
    const userCode = req.query.code;

    // 2. SINK: eval() thực thi chuỗi
    eval(userCode); 

    res.send('Executed!');
});

app.listen(3000);
