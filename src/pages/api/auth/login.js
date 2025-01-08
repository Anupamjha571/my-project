export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_AUTH}/auth/otp?mobile=${req.query.mobile}&partnerId=${req.query.partnerId}&productType=${req.query.productType}`,
        {
          method: 'POST',
          body: JSON.stringify(req.body),
          headers: {
            Authorization:
              req.headers.authorization ||
              'Basic b2F1dGhfY2xpZW50X2lkOnNlY3JldC1hcHA=',
            'content-type': 'application/json',
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        res.status(200).json(data); // Send the response from the external API back to the client
      } else {
        const errorData = await response.text();
        res.status(response.status).send(errorData);
      }
    } catch (error) {
      res.status(500).send('Internal Server Error');
    }
  } else {
    res.status(405).end(); // Method Not Allowed
  }
}
