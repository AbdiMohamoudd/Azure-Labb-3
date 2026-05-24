let items = [
  {
    id: "1",
    title: "Exempel uppgift",
    completed: false,
    createdAt: new Date().toISOString()
  }
];

let nextId = 2;

const db = {
  getAll: () => items,
  getById: (id) => items.find(item => item.id === id),
  create: (data) => {
    const newItem = {
      id: String(nextId++),
      title: data.title,
      completed: data.completed || false,
      createdAt: new Date().toISOString()
    };
    items.push(newItem);
    return newItem;
  },
  update: (id, data) => {
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return null;
    items[index] = { ...items[index], ...data, id };
    return items[index];
  },
  delete: (id) => {
    const index = items.findIndex(item => item.id === id);
    if (index === -1) return false;
    items.splice(index, 1);
    return true;
  }
};

module.exports = db;
