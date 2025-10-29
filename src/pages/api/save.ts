import axios from 'axios';
import { NextApiRequest, NextApiResponse } from 'next';

const SaveSegmentHandler = async (
  req: NextApiRequest,
  res: NextApiResponse
) => {
  try {
    const response = await axios.post(
      'https://webhook.site/52e365f7-2e64-45ef-811c-4c5f56cd1d66',
      req.body
    );
    res.json(response.data);
  } catch (err) {
    console.log('Error:', err);
    res.status(500).send('Failed to send data');
  }
};

export default SaveSegmentHandler;
