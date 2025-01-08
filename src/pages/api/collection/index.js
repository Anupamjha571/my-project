export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_ACCOUNT}/account/collect/payment/collections?size=${req.query.size}&page=${req.query.page}&id=${req.query.id}&status=${req.query.status}&endDate=${req.query.endDate}&startDate=${req.query.startDate}&sort=creationDate,DESC&userId=${req.query.userId}`,
        {
          method: 'GET',
          headers: {
            Authorization: req.headers.authorization,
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
