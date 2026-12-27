const http = require('http');
const PORT = 3000;

let students = [{ id: 1, name: 'Aarav', age: 20 }];

function sendJSON(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const { method, url } = req;

  if (method === 'GET' && url === '/students') {
    return sendJSON(res, 200, students);
  }

  if (method === 'POST' && url === '/students') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        if (!data.name || !data.age) return sendJSON(res, 400, { error: 'Invalid data' });
        const newStudent = { id: Date.now(), name: data.name, age: data.age };
        students.push(newStudent);
        return sendJSON(res, 201, newStudent);
      } catch {
        return sendJSON(res, 400, { error: 'Invalid JSON' });
      }
    });
    return;
  }

  const match = url.match(/^\/students\/(\d+)$/);
  if (match) {
    const id = Number(match[1]);
    const index = students.findIndex((s) => s.id === id);

    if (method === 'PUT') {
      if (index === -1) return sendJSON(res, 404, { error: 'Student not found' });
      let body = '';
      req.on('data', (chunk) => (body += chunk));
      req.on('end', () => {
        try {
          const data = JSON.parse(body);
          students[index] = { ...students[index], ...data, id };
          return sendJSON(res, 200, students[index]);
        } catch {
          return sendJSON(res, 400, { error: 'Invalid JSON' });
        }
      });
      return;
    }

    if (method === 'DELETE') {
      if (index === -1) return sendJSON(res, 404, { error: 'Student not found' });
      students.splice(index, 1);
      return sendJSON(res, 200, { message: 'Student deleted' });
    }
  }

  return sendJSON(res, 404, { error: 'Route not found' });
});

server.listen(PORT, () => console.log(\CRUD server running at http://localhost:\\));
