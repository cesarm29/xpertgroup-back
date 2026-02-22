export const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Cat Backend API',
    version: '0.1.0',
    description: 'API docs for the Cat backend that proxies TheCatAPI'
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    }
  },
  paths: {
    '/breeds': {
      servers: [
        { url: 'https://api.thecatapi.com/v1', description: 'TheCatAPI (external)' },
        { url: 'http://localhost:3000', description: 'Local dev' }
      ],
      get: {
        summary: 'List all breeds',
        responses: { '200': { description: 'OK' } }
      }
    },
    '/breeds/{breed_id}': {
      servers: [
        { url: 'https://api.thecatapi.com/v1', description: 'TheCatAPI (external)' },
        { url: 'http://localhost:3000', description: 'Local dev' }
      ],
      get: {
        summary: 'Get breed by id',
        parameters: [ { name: 'breed_id', in: 'path', required: true, schema: { type: 'string' } } ],
        responses: { '200': { description: 'OK' }, '404': { description: 'Not found' } }
      }
    },
    '/breeds/search': {
      servers: [
        { url: 'https://api.thecatapi.com/v1', description: 'TheCatAPI (external)' },
        { url: 'http://localhost:3000', description: 'Local dev' }
      ],
      get: {
        summary: 'Search breeds',
        parameters: [ { name: 'q', in: 'query', schema: { type: 'string' } } ],
        responses: { '200': { description: 'OK' } }
      }
    },
    '/images/bybreed': {
      servers: [
        { url: 'https://api.thecatapi.com/v1', description: 'TheCatAPI (external)' },
        { url: 'http://localhost:3000', description: 'Local dev' }
      ],
      get: {
        summary: 'Get images for a breed',
        parameters: [
          { name: 'breed_id', in: 'query', required: true, schema: { type: 'string' } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 10 } }
        ],
        responses: { '200': { description: 'OK' }, '400': { description: 'Bad request' } }
      }
    },
    '/users/login': {
      servers: [ { url: 'http://localhost:3000', description: 'Local dev' } ],
      post: {
        summary: 'Login user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: { email: { type: 'string' }, password: { type: 'string' } },
                required: ['email','password']
              }
            }
          }
        },
        responses: { '200': { description: 'User data' }, '400': { description: 'Bad request' }, '401': { description: 'Invalid credentials' } }
      }
    },
    '/users/register': {
      servers: [ { url: 'http://localhost:3000', description: 'Local dev' } ],
      post: {
        summary: 'Register user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: { email: { type: 'string' }, password: { type: 'string' }, name: { type: 'string' } },
                required: ['email','password']
              }
            }
          }
        },
        responses: { '201': { description: 'Created' }, '400': { description: 'Bad request' } }
      }
    },
    '/users': {
      servers: [ { url: 'http://localhost:3000', description: 'Local dev' } ],
      get: {
        security: [ { bearerAuth: [] } ],
        summary: 'List users (no passwords)',
        responses: { '200': { description: 'List of users' } }
      }
    },
    '/users/{id}': {
      servers: [ { url: 'http://localhost:3000', description: 'Local dev' } ],
      put: {
        security: [ { bearerAuth: [] } ],
        summary: 'Update user',
        parameters: [ { name: 'id', in: 'path', required: true, schema: { type: 'string' } } ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: { email: { type: 'string' }, password: { type: 'string' }, name: { type: 'string' } }
              }
            }
          }
        },
        responses: { '200': { description: 'Updated' }, '400': { description: 'Bad request' }, '404': { description: 'Not found' } }
      },
      delete: {
        security: [ { bearerAuth: [] } ],
        summary: 'Delete user',
        parameters: [ { name: 'id', in: 'path', required: true, schema: { type: 'string' } } ],
        responses: { '204': { description: 'Deleted' }, '404': { description: 'Not found' } }
      }
    }
  }
};
