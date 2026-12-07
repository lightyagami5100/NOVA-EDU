import React, { FC, useContext, useEffect, useRef, useState } from 'react';
import {
  IconBook,
  IconDownload,
  IconExternalLink,
  IconFileText,
  IconListDetails,
  IconMessageChatbot,
  IconSchool,
  IconSparkles,
  IconUpload,
  IconX,
} from '@tabler/icons-react';
import { MasterTextbook, VaultChapter } from '@/data/vault/textbookRegistry';
import HomeContext from '@/pages/api/home/home.context';
import { MathText } from '@/components/Markdown/MathText';
import { EDUCATIONAL_PERSONAS } from '@/data/educationalPresets';

interface TextbookReaderModalProps {
  book: MasterTextbook | null;
  isOpen: boolean;
  onClose: () => void;
  initialChapterNumber?: number;
}

function extractStartPage(pageRange?: string): number | null {
  if (!pageRange) return null;
  const match = pageRange.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : null;
}

export const TextbookReaderModal: FC<TextbookReaderModalProps> = ({
  book,
  isOpen,
  onClose,
  initialChapterNumber,
}) => {
  const { dispatch: homeDispatch } = useContext(HomeContext);

  const [showChaptersDrawer, setShowChaptersDrawer] = useState<boolean>(true);
  const [selectedChapter, setSelectedChapter] = useState<VaultChapter | null>(null);
  const [pdfAvailable, setPdfAvailable] = useState<'checking' | 'available' | 'missing'>('checking');
  const [localBlobUrl, setLocalBlobUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (book && initialChapterNumber) {
      const ch = book.chapters.find((c) => c.number === initialChapterNumber);
      setSelectedChapter(ch || book.chapters[0] || null);
    } else if (book && book.chapters.length > 0) {
      setSelectedChapter(book.chapters[0]);
    } else {
      setSelectedChapter(null);
    }
    setLocalBlobUrl(null);
  }, [book, initialChapterNumber]);

  // Verify whether static PDF exists on disk instead of showing a raw 404 iframe
  useEffect(() => {
    if (!isOpen || !book?.fileUrl) {
      setPdfAvailable('missing');
      return;
    }
    if (book.fileUrl.startsWith('blob:')) {
      setPdfAvailable('available');
      return;
    }
    let cancelled = false;
    setPdfAvailable('checking');
    fetch(book.fileUrl, { method: 'HEAD' })
      .then((res) => {
        if (!cancelled) setPdfAvailable(res.ok ? 'available' : 'missing');
      })
      .catch(() => {
        if (!cancelled) setPdfAvailable('missing');
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, book?.fileUrl]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !book) return null;

  const activePdfUrl = localBlobUrl || (pdfAvailable === 'available' ? book.fileUrl : undefined);
  const startPage = extractStartPage(selectedChapter?.pageRange);
  const iframeSrc = activePdfUrl
    ? `${activePdfUrl}#${startPage ? `page=${startPage}&` : ''}view=FitH&toolbar=1&navpanes=1`
    : undefined;

  const handleAttachLocalPdf = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blob = URL.createObjectURL(file);
    setLocalBlobUrl(blob);
    setPdfAvailable('available');
  };

  const handleAskSocraticTutor = () => {
    const chLabel = selectedChapter
      ? `Chapter ${selectedChapter.number}: ${selectedChapter.title} (${selectedChapter.topics.slice(0, 4).join(', ')})`
      : book.bookTitle;
    const tutorPersona = EDUCATIONAL_PERSONAS.find((p) => p.id === 'socratic-tutor');
    homeDispatch({ field: 'selectedGrade', value: book.grade });
    homeDispatch({
      field: 'pendingChatPrompt',
      value: {
        prompt: `Tutor me step-by-step on FBISE Class ${book.grade}th ${book.subjectName} — ${chLabel}. Start with a diagnostic question.`,
        systemPrompt: tutorPersona?.systemPrompt,
        personaId: 'socratic-tutor',
        autoSend: true,
      },
    });
    onClose();
    homeDispatch({ field: 'activeWorkspace', value: 'chat' });
  };

  const handlePracticeMCQs = () => {
    homeDispatch({ field: 'selectedGrade', value: book.grade });
    onClose();
    homeDispatch({ field: 'activeWorkspace', value: 'student' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#0b101b] border border-slate-200 dark:border-white/15 rounded-3xl w-full h-[94vh] max-w-7xl flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 py-3 sm:px-6 sm:py-4 border-b border-slate-200/80 dark:border-white/10 bg-slate-50/90 dark:bg-black/30 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0">
              <IconBook className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="apple-glass-pill px-2 py-0.5 text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  Class {book.grade}th {Number(book.grade) <= 10 ? 'SSC' : 'HSSC'}
                </span>
                <span className="apple-glass-pill px-2 py-0.5 text-[11px] font-mono text-sky-700 dark:text-sky-300">
                  {book.language || 'English'} Medium
                </span>
                {book.category && book.category !== 'Textbook' && (
                  <span className="apple-glass-pill px-2 py-0.5 text-[11px] font-mono text-amber-700 dark:text-amber-300">
                    {book.category}
                  </span>
                )}
                <span className="text-[11px] text-slate-500 dark:text-white/40 font-mono hidden sm:inline">
                  {book.publisher}
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate max-w-lg mt-0.5">
                {book.bookTitle}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowChaptersDrawer(!showChaptersDrawer)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                showChaptersDrawer
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'apple-btn-secondary px-3 py-1.5'
              }`}
            >
              <IconListDetails className="w-4 h-4" />
              <span className="hidden sm:inline">Units ({book.chapters.length})</span>
            </button>

            {activePdfUrl && (
              <>
                <a
                  href={activePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-btn-secondary px-3 py-1.5 text-xs hidden sm:flex"
                >
                  <IconExternalLink className="w-4 h-4" />
                  <span>New Tab</span>
                </a>
                <a
                  href={activePdfUrl}
                  download={`${book.bookTitle}.pdf`}
                  className="apple-btn-secondary px-3 py-1.5 text-xs"
                >
                  <IconDownload className="w-4 h-4 text-emerald-500" />
                  <span className="hidden md:inline">{book.fileSizeFormatted || 'Download'}</span>
                </a>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-200/70 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 text-slate-700 dark:text-white transition-colors"
              aria-label="Close reader"
            >
              <IconX className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden relative">
          {/* Units Drawer (Overlay on mobile, side column on md+) */}
          {showChaptersDrawer && (
            <div className="absolute md:static inset-y-0 left-0 w-72 sm:w-80 md:w-96 bg-white dark:bg-[#080d18] border-r border-slate-200 dark:border-white/10 flex flex-col h-full z-20 shrink-0 shadow-xl md:shadow-none">
              <div className="p-4 border-b border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-black/30 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <IconListDetails className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white">
                    Curricular Units &amp; Topics
                  </span>
                </div>
                <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  {book.totalPages ? `${book.totalPages}p` : `${book.chapters.length} Units`}
                </span>
              </div>

              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {book.chapters.map((ch) => {
                  const isSelected = selectedChapter?.number === ch.number;
                  return (
                    <button
                      type="button"
                      key={ch.number}
                      onClick={() => setSelectedChapter(ch)}
                      className={`w-full text-left p-3 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-sky-500/10 dark:bg-sky-500/20 border-sky-500/40 text-slate-900 dark:text-white shadow-sm'
                          : 'bg-slate-50/70 dark:bg-white/[0.03] border-slate-200/70 dark:border-white/[0.06] text-slate-700 dark:text-white/70 hover:bg-slate-100 dark:hover:bg-white/[0.08]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-6 h-6 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300 flex items-center justify-center text-xs font-mono font-bold shrink-0">
                            {ch.number}
                          </span>
                          <span className="font-semibold text-xs truncate">{ch.title}</span>
                        </div>
                        {ch.pageRange && (
                          <span className="text-[10px] text-slate-400 dark:text-white/40 font-mono shrink-0">
                            {ch.pageRange}
                          </span>
                        )}
                      </div>
                      {ch.urduTitle && (
                        <div className="text-[11px] font-urdu text-slate-500 dark:text-slate-400 text-right mt-1" dir="rtl">
                          {ch.urduTitle}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Reader Surface: PDF Iframe OR Interactive Digital Study Guide */}
          <div className="flex-1 h-full w-full overflow-y-auto bg-slate-100 dark:bg-slate-950 relative">
            {iframeSrc ? (
              <iframe
                key={iframeSrc}
                src={iframeSrc}
                title={book.bookTitle}
                className="w-full h-full border-0 bg-slate-900"
              />
            ) : (
              <div className="p-5 sm:p-8 max-w-3xl mx-auto space-y-6">
                {/* Digital Study Guide Banner */}
                <div className="rounded-2xl p-5 bg-white dark:bg-[#121826] border border-slate-200 dark:border-white/10 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 dark:border-white/10 pb-4">
                    <div>
                      <span className="text-[11px] font-mono uppercase font-bold text-sky-600 dark:text-sky-400">
                        Interactive Digital Chapter Guide
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                        {selectedChapter
                          ? `Unit ${selectedChapter.number}: ${selectedChapter.title}`
                          : book.bookTitle}
                      </h3>
                      {selectedChapter?.urduTitle && (
                        <div className="font-urdu text-sm text-emerald-700 dark:text-emerald-400 mt-1" dir="rtl">
                          {selectedChapter.urduTitle}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".pdf"
                        className="hidden"
                        onChange={handleAttachLocalPdf}
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="apple-btn-secondary px-3 py-1.5 text-xs"
                      >
                        <IconUpload className="w-3.5 h-3.5" />
                        <span>Attach Local PDF</span>
                      </button>
                    </div>
                  </div>

                  {/* Topics Covered */}
                  {selectedChapter?.topics && selectedChapter.topics.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Prescribed SLO Syllabus Topics ({selectedChapter.pageRange || 'Full Unit'})
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {selectedChapter.topics.map((topic, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 text-xs font-medium text-slate-800 dark:text-slate-200 flex items-center gap-2"
                          >
                            <span className="w-5 h-5 rounded-full bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <span>{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Formulas */}
                  {selectedChapter?.keyFormulas && selectedChapter.keyFormulas.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                        <IconSparkles className="w-3.5 h-3.5" />
                        <span>Board Formulas &amp; Equations</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {selectedChapter.keyFormulas.map((f, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20"
                          >
                            <div className="text-xs font-bold text-slate-800 dark:text-white">{f.name}</div>
                            <div className="text-sm text-emerald-800 dark:text-emerald-300 mt-1">
                              <MathText content={f.latex} inline />
                            </div>
                            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-1">
                              SI Unit: {f.units}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quick Actions */}
                  <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      <IconFileText className="w-4 h-4 shrink-0" />
                      <span>
                        {pdfAvailable === 'checking'
                          ? 'Checking local PDF archive...'
                          : 'Offline PDF file not mounted on disk — using indexed digital syllabus & AI tutor.'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePracticeMCQs}
                        className="apple-btn-secondary px-3.5 py-2 text-xs"
                      >
                        <IconSchool className="w-4 h-4 text-indigo-500" />
                        <span>Practice in Student Studio</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleAskSocraticTutor}
                        className="apple-btn-brand px-4 py-2 text-xs"
                      >
                        <IconMessageChatbot className="w-4 h-4" />
                        <span>Ask Socratic AI Tutor</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-black/60 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-white/50 font-mono shrink-0">
          <div className="flex items-center gap-3">
            <span>Edition: {book.edition}</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Academic Year: {book.academicYear}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 dark:text-emerald-400">● Master Synced</span>
            <span>APS&amp;C Pothwar</span>
          </div>
        </div>
      </div>
    </div>
  );
};
