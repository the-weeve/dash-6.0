const { getStore } = require('@netlify/blobs');

exports.handler = async (event, context) => {
  // Allow CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  };

  // Handle OPTIONS request for CORS
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  const store = getStore('dashboard-data');

  // GET request - retrieve data
  if (event.httpMethod === 'GET') {
    try {
      const data = await store.get('data.csv');
      if (!data) {
        return {
          statusCode: 404,
          headers,
          body: JSON.stringify({ error: 'No data found' })
        };
      }
      
      return {
        statusCode: 200,
        headers: {
          ...headers,
          'Content-Type': 'text/csv',
        },
        body: data
      };
    } catch (error) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: error.message })
      };
    }
  }

  // POST request - upload data
  if (event.httpMethod === 'POST') {
    try {
      const csvContent = event.body;
      
      if (!csvContent) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: 'No data provided' })
        };
      }

      await store.set('data.csv', csvContent);

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ 
          success: true, 
          message: 'Data uploaded successfully!' 
        })
      };
    } catch (error) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: error.message })
      };
    }
  }

  return {
    statusCode: 405,
    headers,
    body: JSON.stringify({ error: 'Method not allowed' })
  };
};
