let users = [
  { id: 1, name: "Juan Perez", email: "juan@gmail.com", age: 25 },
  { id: 2, name: "Maria Lopez", email: "maria@gmail.com", age: 30 }
];

// helpers
const success = (res, data, status = 200) => {
  return res.status(status).json({ success: true, data });
};

const error = (res, message, status = 400) => {
  return res.status(status).json({ success: false, message });
};

// GET todos
exports.getUsers = (req, res) => {
  success(res, users);
};

// GET por ID
exports.getUserById = (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) return error(res, "Usuario no encontrado", 404);

  success(res, user);
};

// POST
exports.createUser = (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || !age) {
    return error(res, "Todos los campos son obligatorios", 400);
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    age
  };

  users.push(newUser);
  success(res, newUser, 201);
};

// PUT
exports.updateUser = (req, res) => {
  const user = users.find(u => u.id == req.params.id);

  if (!user) return error(res, "Usuario no encontrado", 404);

  const { name, email, age } = req.body;

  if (!name || !email || !age) {
    return error(res, "Todos los campos son obligatorios", 400);
  }

  user.name = name;
  user.email = email;
  user.age = age;

  success(res, user);
};

// DELETE
exports.deleteUser = (req, res) => {
  const index = users.findIndex(u => u.id == req.params.id);

  if (index === -1) return error(res, "Usuario no encontrado", 404);

  users.splice(index, 1);
  return res.status(204).send();
};