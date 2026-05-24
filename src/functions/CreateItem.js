// Skapar ett nytt item via POST /api/items
// Kräver: { "title": "text" } i bodyn
// Returnerar det skapade itemet

const { app } = require('@azure/functions');
const db = require('./database');

app.http('CreateItem', {
  methods: ['POST'],
  authLevel: 'function',
  route: 'items',
  handler: async (request, context) => {
    const body = await request.json();

    if (!body || !body.title) {
      return {
        status: 400,
        jsonBody: { error: "Fältet 'title' krävs" }
      };
    }

    const newItem = db.create({
      title: body.title,
      completed: body.completed || false
    });

    return {
      status: 201,
      jsonBody: {
        message: "Item skapades!",
        item: newItem
      }
    };
  }
});
