export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { endpoint, body } = req.body;

    if (!endpoint) {
      return res.status(400).json({ error: 'Missing API endpoint' });
    }

    // 2️⃣ Generate HMAC hash (for security)
    const SECRET_KEY = process.env.SECRET_KEY || 'your-secret-key';
    // const hash = crypto
    //   .createHmac('sha256', SECRET_KEY)
    //   .update(JSON.stringify(body))
    //   .digest('hex');

    // 3️⃣ Make request to the backend API
    const backendResponse = await fetch(`${'backend_url'}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        //   'X-Signature': hash,  Send hash for verification
      },
      body: JSON.stringify(body),
    });

    const data = await backendResponse.json();

    // 4️⃣ Send backend response back to the frontend
    return res.status(backendResponse.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
