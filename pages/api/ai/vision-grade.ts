import type { NextApiRequest, NextApiResponse } from 'next';
import { gradeHandwrittenSheetWithAI, VisionGradeRequest } from '@/utils/server/cloudAI';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const body: VisionGradeRequest = req.body;

    if (!body.imageBase64 && !body.questionText) {
      return res.status(400).json({ error: 'Missing image or question text' });
    }

    const result = await gradeHandwrittenSheetWithAI(body);
    return res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    console.error('Vision grading API error:', error);
    return res.status(500).json({ error: 'Internal Server Error', message: error.message });
  }
}
