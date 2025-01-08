export default async function handler(req, res) {
  const { transactionId, pgOrderId, pgSessionId } = req.query;

  try {
    const paymentDetails = await fetchPaymentDetails(
      transactionId,
      pgOrderId,
      pgSessionId
    );
    res.status(200).json(paymentDetails);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch payment details' });
  }
}

async function fetchPaymentDetails(transactionId, pgOrderId, pgSessionId) {
  return {
    payload: {
      key: transactionId,
      pgSessionId,
      pgOrderId,
    },
  };
}
