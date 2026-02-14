const express = require('express')

const app = express();
const port = 8000;

app.get('/:word', (req, res) => {
    const { word } = req.params;
    res.send(word);
});

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});
