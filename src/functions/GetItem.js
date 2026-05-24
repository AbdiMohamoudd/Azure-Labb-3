// Hämtar items via GET /api/items
// Lägg till /{id} för att hämta ett specifikt item
// Returnerar alla items eller ett specifikt item

const { app } = require('@azure/functions');
const db = require('./database');

app.http('GetItem', {
  methods: ['GET'],
  authLevel: 'function',
  route: 'items/{id?}',
  handler: async (request, context) => {
    const id = request.params.id;

    if (id) {
      const item = db.getById(id);
      if (!item) {
        return {
          status: 404,
          jsonBody: { error: `Item med id '${id}' hittades inte` }
        };
      }
      return {
        status: 200,
        jsonBody: item
      };
    }

    const allItems = db.getAll();
    return {
      status: 200,
      jsonBody: {
        count: allItems.length,
        items: allItems
      }
    };
  }
});
