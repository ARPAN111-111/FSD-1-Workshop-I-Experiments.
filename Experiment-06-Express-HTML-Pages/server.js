import express from 'express';
import { readFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = 3000;

async function servePage(fileName, res) {
  try {
    const filePath = path.join(__dirname, 'public', fileName);
    const html = await readFile(filePath, 'utf-8');
    res.type('html').send(html);
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
}

app.get('/', (req, res) => servePage('index.html', res));
app.get('/about', (req, res) => servePage('about.html', res));
app.get('/contact', (req, res) => servePage('contact.html', res));

app.use((req, res) => res.status(404).send('Page not found'));

app.listen(PORT, () => console.log(\Open http://localhost:\\));
