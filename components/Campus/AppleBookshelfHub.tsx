import React, { FC, useContext, useEffect, useMemo, useState } from 'react';
import {
  IconBooks,
  IconSearch,
  IconFileText,
  IconCheck,
  IconX,
  IconSparkles,
  IconArrowRight,
  IconBook,
} from '@tabler/icons-react';
import HomeContext from '@/pages/api/home/home.context';
import { getMasterTextbooks, MasterTextbook, VaultChapter } from '@/data/vault/textbookRegistry';
import { TextbookReaderModal } from '@/components/Common/TextbookReaderModal';
import { useScrollContainer } from '@/hooks/useScrollEffects';
import { BackToTopButton, ScrollReveal } from '@/components/Common/ScrollEffects';

export const AppleBookshelfHub: FC = () => {
  const { dispatch: homeDispatch } = useContext(HomeContext);
  const { containerRef, showBackToTop, scrollToTop } = useScrollContainer();

  const [books, setBooks] = useState<MasterTextbook[]>([]);
  const [selectedGradeFilter, setSelectedGradeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBook, setActiveBook] = useState<MasterTextbook | null>(null);
  const [readerBook, setReaderBook] = useState<MasterTextbook | null>(null);
  const [readerChapter, setReaderChapter] = useState<number | undefined>(undefined);

  useEffect(() => {
    setBooks(getMasterTextbooks());
  }, []);

  const getSubjectTheme = (subjectId: string) => {
    switch (subjectId) {
      case 'physics':
        return { bg: 'from-blue-600 to-indigo-800' };
      case 'chemistry':
        return { bg: 'from-amber-600 to-orange-800' };
      case 'mathematics':
        return { bg: 'from-emerald-600 to-teal-800' };
      case 'biology':
        return { bg: 'from-rose-600 to-pink-800' };
      case 'computer':
      case 'computer_science':
        return { bg: 'from-purple-600 to-indigo-900' };
      case 'english':
        return { bg: 'from-sky-700 to-slate-800' };
      default:
        return { bg: 'from-slate-700 to-slate-900' };
    }
  };

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      const matchesGrade = selectedGradeFilter === 'all' || book.grade === selectedGradeFilter;
      if (!matchesGrade) return false;
      if (!q) return true;
      return (
        book.bookTitle.toLowerCase().includes(q) ||
        book.subjectName.toLowerCase().includes(q) ||
        book.publisher.toLowerCase().includes(q) ||
        book.chapters.some(
          (ch) =>
            ch.title.toLowerCase().includes(q) ||
            ch.topics.some((t) => t.toLowerCase().includes(q))
        )
      );
    });
  }, [books, selectedGradeFilter, searchQuery]);

  const handleOpenPaperGenerator = (book: MasterTextbook) => {
    homeDispatch({ field: 'selectedGrade', value: book.grade });
    homeDispatch({ field: 'activeWorkspace', value: 'teacher' });
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-full overflow-y-auto bg-[var(--canvas-bg)] text-[var(--canvas-text)] pb-32 select-none transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-4 md:px-8 pt-6 md:pt-10 space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            Federal Board Prescribed Locker • {books.length} Mastered Volumes
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Curriculum Bookshelf
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl">
            National Book Foundation (NBF) &amp; Punjab Curriculum Textbooks synced with Admin Locker. Open any volume to study chapters or generate a balanced TOS exam paper.
          </p>
        </div>

        {/* Sticky Search & Filter Bar */}
        <div className="sticky top-2 z-20 apple-glass rounded-2xl p-3 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <IconSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search textbooks, chapters, or topics..."
              className="apple-input w-full pl-10 pr-8 py-2 text-xs text-slate-900 dark:text-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <IconX size={14} />
              </button>
            )}
          </div>

          <div className="apple-segmented-control inline-flex items-center self-start sm:self-auto overflow-x-auto max-w-full no-scrollbar">
            {[
              { id: 'all', label: `All (${books.length})` },
              { id: '9', label: 'Class 9th' },
              { id: '10', label: 'Class 10th' },
              { id: '11', label: 'Class 11th' },
              { id: '12', label: 'Class 12th' },
            ].map((g) => (
              <button
                type="button"
                key={g.id}
                onClick={() => setSelectedGradeFilter(g.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all whitespace-nowrap ${
                  selectedGradeFilter === g.id
                    ? 'apple-segmented-active'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBooks.map((book, idx) => {
            const theme = getSubjectTheme(book.subjectId);
            return (
              <ScrollReveal key={book.id} delayMs={Math.min(240, (idx % 6) * 40)}>
                <div className="apple-glass-card rounded-3xl p-4 flex flex-col justify-between h-full hover:shadow-xl transition-all duration-200 group">
                  <div
                    onClick={() => {
                      setReaderChapter(undefined);
                      setReaderBook(book);
                    }}
                    className={`apple-book-cover h-48 rounded-2xl bg-gradient-to-br ${theme.bg} p-4 flex flex-col justify-between cursor-pointer text-white relative`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold">
                        Grade {book.grade}th
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/25 text-white/90">
                        {book.language || 'English'}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="text-xl font-bold tracking-tight leading-tight">
                        {book.subjectName}
                      </div>
                      <div className="text-[11px] opacity-80 truncate">{book.publisher}</div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] border-t border-white/15 pt-2">
                      <span className="font-medium">{book.chapters.length} Chapters</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-200">
                        <IconCheck size={13} stroke={2.5} /> Ready
                      </span>
                    </div>
                  </div>

                  <div className="pt-3.5 space-y-3">
                    <div>
                      <div className="text-xs font-semibold text-slate-900 dark:text-white line-clamp-1">
                        {book.bookTitle}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {book.edition}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setReaderChapter(undefined);
                          setReaderBook(book);
                        }}
                        className="apple-btn-emerald flex-1 py-2 px-3 text-xs"
                      >
                        <IconBook size={14} />
                        <span>Read</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveBook(book)}
                        className="apple-btn-secondary py-2 px-3 text-xs"
                        title="Preview Chapters"
                      >
                        <IconBooks size={14} />
                        <span>Units</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenPaperGenerator(book)}
                        className="apple-btn-brand py-2 px-3 text-xs"
                        title="Generate TOS Paper"
                      >
                        <IconFileText size={14} />
                        <span>TOS</span>
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {filteredBooks.length === 0 && (
          <div className="apple-glass-card rounded-3xl p-12 text-center space-y-3">
            <IconBooks className="w-12 h-12 text-slate-400 mx-auto" />
            <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              No textbooks matching &ldquo;{searchQuery}&rdquo;
            </div>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Try searching by subject name, chapter title, or clear your grade filter.
            </p>
          </div>
        )}

        {/* CHAPTER DETAIL MODAL */}
        {activeBook && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveBook(null)}
          >
            <div
              className="bg-white dark:bg-[#111520] rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 dark:border-white/15 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-5 border-b border-slate-200/80 dark:border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                    Grade {activeBook.grade}th • {activeBook.publisher}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {activeBook.bookTitle}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveBook(null)}
                  className="apple-glass-pill p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                >
                  <IconX size={16} />
                </button>
              </div>

              <div className="p-5 overflow-y-auto space-y-3">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Indexed Chapters &amp; Topics ({activeBook.chapters.length})
                </div>

                <div className="space-y-2">
                  {activeBook.chapters.map((ch: VaultChapter) => (
                    <div
                      key={ch.number}
                      onClick={() => {
                        setReaderChapter(ch.number);
                        setReaderBook(activeBook);
                        setActiveBook(null);
                      }}
                      className="p-3.5 rounded-2xl apple-glass-subtle border border-slate-200/60 dark:border-white/10 hover:border-sky-500/40 cursor-pointer space-y-2 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-slate-200 dark:bg-white/10 text-xs font-bold flex items-center justify-center text-slate-700 dark:text-slate-300">
                            {ch.number}
                          </span>
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {ch.title}
                          </span>
                        </div>
                        {ch.pageRange && (
                          <span className="text-[10px] font-mono text-slate-400">
                            {ch.pageRange}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5 pl-8">
                        {ch.topics.map((t, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {ch.keyFormulas && ch.keyFormulas.length > 0 && (
                        <div className="pl-8 text-[11px] text-sky-600 dark:text-sky-400 flex items-center gap-1 font-medium">
                          <IconSparkles size={12} />
                          <span>{ch.keyFormulas.length} Prescribed Formulas Linked</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between bg-slate-50/70 dark:bg-white/[0.02]">
                <span className="text-xs text-slate-500 font-mono truncate max-w-[260px]">
                  {activeBook.edition}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setReaderChapter(undefined);
                      setReaderBook(activeBook);
                      setActiveBook(null);
                    }}
                    className="apple-btn-secondary text-xs py-2"
                  >
                    Open Reader
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenPaperGenerator(activeBook)}
                    className="apple-btn-primary text-xs py-2"
                  >
                    <span>Generate TOS</span>
                    <IconArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <TextbookReaderModal
        book={readerBook}
        isOpen={Boolean(readerBook)}
        onClose={() => setReaderBook(null)}
        initialChapterNumber={readerChapter}
      />

      <BackToTopButton visible={showBackToTop} onClick={scrollToTop} />
    </div>
  );
};
