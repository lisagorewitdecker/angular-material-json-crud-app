const path = require('path');
const jsonServer = require('json-server');

const server = jsonServer.create();
const dbFile = path.resolve(process.env.DB_FILE || path.join(__dirname, 'db.json'));
const router = jsonServer.router(dbFile);
const port = Number(process.env.PORT || 3000);

function numericId(value) {
  if (typeof value !== 'number' && (typeof value !== 'string' || value.trim() === '')) {
    return undefined;
  }

  const id = Number(value);
  return Number.isSafeInteger(id) ? id : undefined;
}

server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);

server.post('/employees', (req, res, next) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({error: 'Employee must be a JSON object.'});
  }

  const employees = router.db.get('employees').value();
  if (!Array.isArray(employees)) {
    return res.status(500).json({error: 'Employee data is not available.'});
  }

  const existingIds = new Set(
    employees
      .map(employee => numericId(employee && employee.id))
      .filter(id => id !== undefined)
  );
  let nextId = 1;
  while (existingIds.has(nextId)) {
    nextId += 1;
  }

  if (!Number.isSafeInteger(nextId)) {
    return res.status(500).json({error: 'Could not allocate an employee ID.'});
  }

  req.body.id = nextId;
  next();
});

server.use(router);
server.listen(port, () => {
  console.log(`JSON Server is running on port ${port}`);
});