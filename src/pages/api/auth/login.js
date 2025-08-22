export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_AUTH_V1}/auth/otp?mobile=${
          req.query.mobile
        }&partnerId=${req.query.partnerId || ''}&productType=${
          req.query.productType || ''
        }&pcId=${req.query.programId || ''}&sourceBy=${
          req.query?.sourceBy || ''
        }&sourceType=${req.query?.sourceType || ''}&medium=${
          req.query?.medium || ''
        }`,
        {
          method: 'POST',
          body: JSON.stringify(req.body),
          headers: {
            Authorization: req.query.clientToken
              ? `Basic ${req.query.clientToken}`
              : 'Basic b2F1dGhfY2xpZW50X2lkOnNlY3JldC1hcHA=',
            'content-type': 'application/json',
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        res.status(200).json(data);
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
