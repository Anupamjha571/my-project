const querystring = require('querystring');

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const urlEncodedData = querystring.stringify(req.body);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_AUTH_V1}/oauth/token`,
        {
          method: 'POST',
          body: urlEncodedData,
          json: false,
          headers: {
            Authorization: 'Basic b2F1dGhfY2xpZW50X2lkOnNlY3JldC1hcHA=',
            'Content-type': 'application/x-www-form-urlencoded',
          },
        }
      );
      // Check the response status and handle it accordingly
      if (response.ok) {
        const data = await response.json();
        res.status(200).json(data); // Send the response from the external API back to the client
      } else {
        const errorData = await response.text();
        res.status(response.status).json(errorData);
      }
    } catch (error) {
      res.status(500).send('Internal Server Error');
    }
  } else {
    res.status(405).end(); // Method Not Allowed
  }
}
