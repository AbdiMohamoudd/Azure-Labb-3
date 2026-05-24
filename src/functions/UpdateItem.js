// Uppdaterar ett item via PUT /api/items/{id}
// Kräver: { "title": "text", "completed": true/false } i bodyn
// Returnerar det uppdaterade itemet

const { app } = require('@azure/functions');
const db = require('./database');

app.http('UpdateItem', {
  methods: ['PUT'],
  authLevel: 'function',
  route: 'items/{id}',
  handler: async (request, context) => {
    const id = request.params.id;
    const body = await request.json();

    if (!body) {
      return {
        status: 400,
        jsonBody: { error: "Request body saknas" }
      };
    }

    const updatedItem = db.update(id, {
      title: body.title,
      completed: body.completed
    });

    if (!updatedItem) {
      return {
        status: 404,
        jsonBody: { error: `Item med id '${id}' hittades inte` }
      };
    }

    return {
      status: 200,
      jsonBody: {
        message: "Item uppdaterades!",
        item: updatedItem
      }
    };
  }
});
