const express = require('express');
const app = express();
const port = 8000;

const Caesar = require('caesar-salad').Vigenere;
const SECRET = 'password';


app.get('/:word', (req, res, next) => {
  const { word } = req.params;


  if (word === 'encode' || word === 'decode') return next();

  res.send(word);
});


app.get('/encode/:text', (req, res) => {
  const { text } = req.params;
  const encrypted = Caesar.Cipher(SECRET).crypt(text);
  res.send(encrypted);
});


app.get('/decode/:text', (req, res) => {
  const { text } = req.params;
  const decrypted = Caesar.Decipher(SECRET).crypt(text);
  res.send(decrypted);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
