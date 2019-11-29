import { NextApiRequest, NextApiResponse } from 'next';

export default function status(_request: NextApiRequest, response: NextApiResponse) {
  response.status(200).json({ status: 'ok', renderedBy: 'Next.js 9 API route' });
}
