// Tar bort ett item via DELETE /api/items/{id}
// Returnerar bekräftelse om borttagningen lyckades

const { app } = require('@azure/functions');
const db = require('./database');

app.http('DeleteItem', {
  methods: ['DELETE'],
  authLevel: 'function',
  route: 'items/{id}',
  handler: async (request, context) => {
    const id = request.params.id;

    const deleted = db.delete(id);

    if (!deleted) {
      return {
        status: 404,
        jsonBody: { error: `Item med id '${id}' hittades inte` }
      };
    }

    return {
      status: 200,
      jsonBody: { message: `Item med id '${id}' togs bort!` }
    };
  }
});
