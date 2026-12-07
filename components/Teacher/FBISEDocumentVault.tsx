import React, { FC, useContext, useEffect, useMemo, useState } from 'react';
import {
  IconDownload,
  IconEye,
  IconFileText,
  IconMessageChatbot,
  IconSearch,
  IconSparkles,
  IconX,
} from '@tabler/icons-react';
import {
  FBISE_OFFICIAL_DOCUMENTS,
  FBISEOfficialDocument,
} from '@/data/fbiseOfficialRepository';
import HomeContext from '@/pages/api/home/home.context';
import { EDUCATIONAL_PERSONAS } from '@/data/educationalPresets';

export const FBISEDocumentVault: FC = () => {
  const {
    state: { selectedGrade: globalGrade },
    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedGrade, setSelectedGrade] = useState<string>('All');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [visibleLimit, setVisibleLimit] = useState<number>(24);
  const [previewDoc, setPreviewDoc] = useState<FBISEOfficialDocument | null>(null);
  const [pdfReachable, setPdfReachable] = useState<'checking' | 'ok' | 'missing'>('checking');

  const categories = ['All', 'Textbooks', 'E_Sheets', 'Model_Papers', 'Practicals_PBA', 'SLO_Curriculum', 'General_Guidelines'];
  const grades = ['All', '9', '10', '11', '12'];
  const subjects = [
    'All',
    'Physics',
    'Chemistry',
    'Biology',
    'Mathematics',
    'Computer Science',
    'English',
    'Urdu',
    'Islamiyat',
    'Pakistan Studies',
    'Economics',
    'Tarjama-tul-Quran',
  ];

  useEffect(() => {
    setVisibleLimit(24);
  }, [searchQuery, selectedCategory, selectedGrade, selectedSubject]);

  useEffect(() => {
    if (!previewDoc) return;
    let cancelled = false;
    setPdfReachable('checking');
    fetch(previewDoc.url, { method: 'HEAD' })
      .then((res) => {
        if (!cancelled) setPdfReachable(res.ok ? 'ok' : 'missing');
      })
      .catch(() => {
        if (!cancelled) setPdfReachable('missing');
      });

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleKey);
    };
  }, [previewDoc]);

  const filteredDocs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FBISE_OFFICIAL_DOCUMENTS.filter((doc) => {
      const matchesSearch =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.filename.toLowerCase().includes(q) ||
        doc.subject.toLowerCase().includes(q);
      const matchesCat = selectedCategory === 'All' || doc.category === selectedCategory;
      const matchesGrade = selectedGrade === 'All' || doc.grade === selectedGrade || doc.grade === 'All';
      const matchesSubj =
        selectedSubject === 'All' ||
        doc.subject.toLowerCase().includes(selectedSubject.toLowerCase()) ||
        doc.title.toLowerCase().includes(selectedSubject.toLowerCase());
      return matchesSearch && matchesCat && matchesGrade && matchesSubj;
    });
  }, [searchQuery, selectedCategory, selectedGrade, selectedSubject]);

  const featuredDocs = useMemo(() => {
    const featuredIds = ['fbise_20', 'fbise_10', 'fbise_22'];
    return FBISE_OFFICIAL_DOCUMENTS.filter(
      (d) => featuredIds.includes(d.id) || d.filename.includes('50_percent')
    ).slice(0, 3);
  }, []);

  const handleGenerateFromDoc = (doc: FBISEOfficialDocument) => {
    const examiner = EDUCATIONAL_PERSONAS.find((p) => p.id === 'fbise-examiner');
    homeDispatch({
      field: 'pendingChatPrompt',
      value: {
        prompt: `Based on the official FBISE document "${doc.title}" (${doc.category.replace('_', ' ')}, Subject: ${doc.subject}, Grade: ${doc.grade === 'All' ? globalGrade : doc.grade}), summarize the key 2026 board assessment rules and create 3 sample SLO questions with marking keys.`,
        systemPrompt: examiner?.systemPrompt,
        personaId: 'fbise-examiner',
        autoSend: true,
      },
    });
    setPreviewDoc(null);
    homeDispatch({ field: 'activeWorkspace', value: 'chat' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="apple-glass p-5 md:p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="apple-glass-pill px-2.5 py-0.5 text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
              {FBISE_OFFICIAL_DOCUMENTS.length} Official Board Artifacts
            </span>
            <span className="text-xs text-slate-500 dark:text-white/50 font-mono">FBISE Repository</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            FBISE Document, E-Sheet &amp; Textbook Vault
          </h2>
          <p className="text-xs text-slate-500 dark:text-white/60 mt-1 max-w-2xl">
            Search 206 authentic FBISE model papers, E-sheets, SLO frameworks, and prescribed textbooks. Preview documents or ask Nova AI to build quizzes from any artifact.
          </p>
        </div>
      </div>

      {/* Featured 2026 Board Milestones */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-500 dark:text-white/50 uppercase tracking-wider flex items-center gap-2">
          <IconSparkles className="w-4 h-4 text-amber-500" />
          <span>Core 2026 Examination Restructure Documents</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {featuredDocs.map((fDoc) => (
            <div
              key={fDoc.id}
              className="apple-glass-card p-4 rounded-xl border border-amber-500/25 flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex justify-between items-center text-[10px] font-mono text-amber-700 dark:text-amber-400 mb-1">
                  <span>{fDoc.category}</span>
                  <span>{fDoc.sizeMb} MB</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                  {fDoc.title}
                </h4>
                <div className="text-[11px] text-slate-500 dark:text-white/50 mt-1">
                  {fDoc.subject} • {fDoc.grade === 'All' ? 'All Classes' : `Class ${fDoc.grade}th`}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-200/70 dark:border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => handleGenerateFromDoc(fDoc)}
                  className="apple-btn-secondary text-[11px] py-1.5 px-3 flex-1"
                >
                  <IconMessageChatbot className="w-3.5 h-3.5 text-sky-500" />
                  <span>AI Quiz</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(fDoc)}
                  className="apple-btn-emerald text-[11px] py-1.5 px-3"
                >
                  <IconEye className="w-3.5 h-3.5" />
                  <span>Inspect</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="apple-glass-card p-4 space-y-3">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <IconSearch className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={`Search ${FBISE_OFFICIAL_DOCUMENTS.length} FBISE PDFs, textbooks, or E-sheets...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full apple-input pl-9 pr-4 py-2 text-xs"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="apple-input py-2 px-3 text-xs w-full md:w-auto"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'Textbooks' ? 'Prescribed Textbooks' : c.replace('_', ' ')}
              </option>
            ))}
          </select>

          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="apple-input py-2 px-3 text-xs w-full md:w-auto"
          >
            {grades.map((g) => (
              <option key={g} value={g}>
                {g === 'All' ? 'All Grades' : `Class ${g}th`}
              </option>
            ))}
          </select>

          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="apple-input py-2 px-3 text-xs w-full md:w-auto"
          >
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-between items-center text-xs text-slate-500 dark:text-white/50 pt-1 border-t border-slate-200/60 dark:border-white/[0.06]">
          <span>
            Showing <strong className="text-slate-900 dark:text-white font-mono">{Math.min(visibleLimit, filteredDocs.length)}</strong> of{' '}
            <strong className="text-slate-900 dark:text-white font-mono">{filteredDocs.length}</strong> matching files
          </span>
          {(searchQuery || selectedCategory !== 'All' || selectedGrade !== 'All' || selectedSubject !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedGrade('All');
                setSelectedSubject('All');
              }}
              className="text-sky-600 dark:text-sky-400 hover:underline text-xs font-semibold"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Paginated Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredDocs.slice(0, visibleLimit).map((doc) => (
          <div
            key={doc.id}
            className="apple-glass-card p-4 rounded-xl flex flex-col justify-between space-y-3 group"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="apple-glass-pill px-2 py-0.5 text-[10px] font-mono text-sky-700 dark:text-sky-400 font-semibold">
                  {doc.docType}
                </span>
                <span className="text-[10px] font-mono text-slate-400">{doc.sizeMb} MB</span>
              </div>

              <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2 pt-1">
                {doc.title}
              </h4>

              <div className="text-[11px] text-slate-500 dark:text-white/50 space-y-0.5">
                <div>Subject: <strong className="text-slate-700 dark:text-white/80">{doc.subject}</strong></div>
                <div>Grade: <strong className="text-slate-700 dark:text-white/80">{doc.grade === 'All' ? 'All Classes' : `Class ${doc.grade}th`}</strong></div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-slate-200/70 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => handleGenerateFromDoc(doc)}
                className="apple-btn-secondary text-xs py-1.5 px-3 flex-1"
              >
                <IconSparkles className="w-3.5 h-3.5 text-sky-500" />
                <span>AI Guide</span>
              </button>

              <button
                type="button"
                onClick={() => setPreviewDoc(doc)}
                className="apple-btn-brand text-xs py-1.5 px-3"
              >
                <IconEye className="w-3.5 h-3.5" />
                <span>Inspect</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {visibleLimit < filteredDocs.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleLimit((prev) => prev + 24)}
            className="apple-btn-secondary px-6 py-2 text-xs"
          >
            Load More Documents ({filteredDocs.length - visibleLimit} remaining)
          </button>
        </div>
      )}

      {/* Modal */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 dark:bg-black/80 backdrop-blur-md p-4 md:p-8 animate-fade-in"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#111520] w-full max-w-5xl h-[85vh] flex flex-col rounded-3xl overflow-hidden border border-slate-200 dark:border-white/20 shadow-2xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04]">
              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400">
                  <span>{previewDoc.category}</span>
                  <span>•</span>
                  <span>{previewDoc.sizeMb} MB</span>
                </div>
                <h3 className="text-sm md:text-base font-bold text-slate-900 dark:text-white truncate">
                  {previewDoc.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleGenerateFromDoc(previewDoc)}
                  className="apple-btn-brand text-xs py-1.5 px-3"
                >
                  <IconMessageChatbot className="w-3.5 h-3.5" />
                  <span>Generate Quiz in Chat</span>
                </button>
                {pdfReachable === 'ok' && (
                  <a
                    href={previewDoc.url}
                    download={previewDoc.filename}
                    className="apple-btn-secondary text-xs py-1.5 px-3"
                  >
                    <IconDownload className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  className="p-2 rounded-full apple-glass-pill"
                >
                  <IconX className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 w-full h-full bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
              {pdfReachable === 'ok' ? (
                <iframe
                  src={previewDoc.url}
                  className="w-full h-full border-0"
                  title={previewDoc.title}
                />
              ) : (
                <div className="p-8 max-w-lg text-center space-y-4">
                  <IconFileText className="w-12 h-12 mx-auto text-sky-500 opacity-75" />
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {previewDoc.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    File <code className="font-mono">{previewDoc.filename}</code> ({previewDoc.docType}, {previewDoc.sizeMb} MB) is indexed for {previewDoc.subject} ({previewDoc.grade === 'All' ? 'All Classes' : `Class ${previewDoc.grade}th`}). Local PDF volume is not mounted on disk, so you can generate an instant AI summary or SLO quiz directly in Neural Chat.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleGenerateFromDoc(previewDoc)}
                    className="apple-btn-brand mx-auto px-5 py-2.5 text-xs"
                  >
                    <IconSparkles className="w-4 h-4" />
                    <span>Summarize &amp; Build Quiz with AI</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
