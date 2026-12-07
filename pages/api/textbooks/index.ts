import type { NextApiRequest, NextApiResponse } from 'next';
import { DEFAULT_MASTER_TEXTBOOKS, MasterTextbook } from '@/data/vault/textbookRegistry';

type ResponseData = {
  success: boolean;
  message: string;
  data?: MasterTextbook[] | MasterTextbook;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method === 'GET') {
    const { grade, subjectId } = req.query;
    let books = DEFAULT_MASTER_TEXTBOOKS;

    if (grade) {
      books = books.filter((b) => b.grade === grade);
    }
    if (subjectId) {
      books = books.filter((b) => b.subjectId === subjectId);
    }

    return res.status(200).json({
      success: true,
      message: 'Master textbooks retrieved successfully.',
      data: books,
    });
  }

  if (req.method === 'POST') {
    try {
      const {
        grade,
        subjectId,
        subjectName,
        urduSubjectName,
        bookTitle,
        publisher,
        edition,
        academicYear,
        chapters,
      } = req.body;

      if (!grade || !subjectId || !bookTitle) {
        return res.status(400).json({
          success: false,
          message: 'Missing required textbook metadata (grade, subjectId, bookTitle).',
        });
      }

      const newBook: MasterTextbook = {
        id: `tb-${subjectId}-${grade}-${Date.now()}`,
        grade,
        subjectId,
        subjectName: subjectName || subjectId,
        urduSubjectName: urduSubjectName || '',
        bookTitle,
        publisher: publisher || 'National Book Foundation (NBF)',
        edition: edition || '2026 Master Edition',
        isMastered: true,
        academicYear: academicYear || '2025-2026',
        lastIngestedDate: new Date().toISOString().split('T')[0],
        totalChapters: chapters ? chapters.length : 0,
        chapters: chapters || [],
      };

      return res.status(200).json({
        success: true,
        message: `Successfully ingested and mastered: ${bookTitle}`,
        data: newBook,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error?.message || 'Failed to ingest textbook into campus locker.',
      });
    }
  }

  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
}
