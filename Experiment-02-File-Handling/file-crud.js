const fs = require('fs').promises;
const fileName = 'notes.txt';

async function runFileCRUD() {
  try {
    // Create / Write
    await fs.writeFile(fileName, 'FSD Workshop-I\\n');
    console.log('File created.');

    // Read original content
    let content = await fs.readFile(fileName, 'utf-8');
    console.log('Original content:\\n' + content.trim());

    // Update / Append
    await fs.appendFile(fileName, 'Learning Node.js file system module.\\n');
    content = await fs.readFile(fileName, 'utf-8');
    console.log('Updated content:\\n' + content.trim());

    // Delete
    await fs.unlink(fileName);
    console.log('File deleted.');
  } catch (err) {
    console.error('Error:', err.message);
  }
}

runFileCRUD();
