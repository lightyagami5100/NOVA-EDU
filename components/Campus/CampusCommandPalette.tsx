import React, { FC, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  IconActivity,
  IconBook,
  IconBooks,
  IconBuildingSkyscraper,
  IconCash,
  IconChalkboard,
  IconChevronRight,
  IconFileCertificate,
  IconMessageChatbot,
  IconSchool,
  IconSearch,
  IconSettings,
  IconUserCheck,
  IconX,
} from '@tabler/icons-react';
import HomeContext from '@/pages/api/home/home.context';
import { WorkspaceType } from '@/pages/api/home/home.state';
import { useCampusData } from '@/hooks/useCampusData';
import { getMasterTextbooks, MasterTextbook } from '@/data/vault/textbookRegistry';
import { TextbookReaderModal } from '@/components/Common/TextbookReaderModal';

interface PaletteResult {
  id: string;
  group: 'Workspace' | 'Student' | 'Textbook' | 'Action';
  title: string;
  subtitle: string;
  badge?: string;
  icon: React.ReactNode;
  onSelect: () => void;
}

export const CampusCommandPalette: FC = () => {
  const {
    state: { showCommandPalette },
    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const { store } = useCampusData();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [readerBook, setReaderBook] = useState<MasterTextbook | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = () => {
    homeDispatch({ field: 'showCommandPalette', value: false });
    setQuery('');
    setActiveIndex(0);
  };

  useEffect(() => {
    if (showCommandPalette) {
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [showCommandPalette]);

  const books = useMemo(() => getMasterTextbooks(), []);

  const results: PaletteResult[] = useMemo(() => {
    const q = query.trim().toLowerCase();

    const workspaceItems: PaletteResult[] = [
      {
        id: 'ws-summary',
        group: 'Workspace',
        title: 'Campus Summary & Live Radar',
        subtitle: 'Executive KPIs, weekly attendance chart & institutional switches',
        icon: <IconActivity className="w-4 h-4 text-emerald-500" />,
        onSelect: () => {
          homeDispatch({ field: 'activeWorkspace', value: 'summary' });
          closePalette();
        },
      },
      {
        id: 'ws-bookshelf',
        group: 'Workspace',
        title: 'Curriculum Bookshelf (45 Books)',
        subtitle: 'Browse NBF & Punjab Board textbooks and chapter guides',
        icon: <IconBooks className="w-4 h-4 text-rose-500" />,
        onSelect: () => {
          homeDispatch({ field: 'activeWorkspace', value: 'bookshelf' });
          closePalette();
        },
      },
      {
        id: 'ws-teacher',
        group: 'Workspace',
        title: 'Teacher Cockpit (TOS Papers, OMR, Lesson Planner)',
        subtitle: 'Generate FBISE 30/50/20 papers, OCR grade & publish exams',
        icon: <IconChalkboard className="w-4 h-4 text-sky-500" />,
        onSelect: () => {
          homeDispatch({ field: 'activeWorkspace', value: 'teacher' });
          closePalette();
        },
      },
      {
        id: 'ws-student',
        group: 'Workspace',
        title: 'Student Studio (SLO Arena, OMR, E-Sheet, Viva)',
        subtitle: 'Practice live board MCQs, ruled E-sheets & practical viva',
        icon: <IconSchool className="w-4 h-4 text-indigo-500" />,
        onSelect: () => {
          homeDispatch({ field: 'activeWorkspace', value: 'student' });
          closePalette();
        },
      },
      {
        id: 'ws-attendance',
        group: 'Workspace',
        title: 'Daily Attendance & 75% Rule 14-B Radar',
        subtitle: 'Date-keyed roll call, CSV import/export & parent WhatsApp alerts',
        icon: <IconUserCheck className="w-4 h-4 text-blue-500" />,
        onSelect: () => {
          homeDispatch({ field: 'activeWorkspace', value: 'attendance' });
          closePalette();
        },
      },
      {
        id: 'ws-dmc',
        group: 'Workspace',
        title: 'Report Cards & Interactive Gradebook (DMC)',
        subtitle: 'Edit Theory/Practical marks, GPA & print official DMCs',
        icon: <IconFileCertificate className="w-4 h-4 text-amber-500" />,
        onSelect: () => {
          homeDispatch({ field: 'activeWorkspace', value: 'report_card' });
          closePalette();
        },
      },
      {
        id: 'ws-finance',
        group: 'Workspace',
        title: 'Campus Fee Challans & Treasury Ledger',
        subtitle: 'Collect student tuition fees, print challans & WhatsApp reminders',
        icon: <IconCash className="w-4 h-4 text-emerald-500" />,
        onSelect: () => {
          homeDispatch({ field: 'activeWorkspace', value: 'finance' });
          closePalette();
        },
      },
      {
        id: 'ws-admin',
        group: 'Workspace',
        title: 'Admin Command Center & Bilingual Circulars',
        subtitle: 'Syllabus pacing, risk radar, textbook locker & Urdu/English notices',
        icon: <IconBuildingSkyscraper className="w-4 h-4 text-purple-500" />,
        onSelect: () => {
          homeDispatch({ field: 'activeWorkspace', value: 'admin' });
          closePalette();
        },
      },
      {
        id: 'ws-chat',
        group: 'Workspace',
        title: 'Nova Neural AI Chat & MathJax Sandbox',
        subtitle: 'Socratic Tutor, FBISE Examiner, PDF upload & LaTeX equations',
        icon: <IconMessageChatbot className="w-4 h-4 text-cyan-500" />,
        onSelect: () => {
          homeDispatch({ field: 'activeWorkspace', value: 'chat' });
          closePalette();
        },
      },
      {
        id: 'act-settings',
        group: 'Action',
        title: 'Open Institutional & AI Engine Settings',
        subtitle: 'Configure school name, Gemini/OpenAI/Groq keys & campus data',
        icon: <IconSettings className="w-4 h-4 text-slate-500" />,
        onSelect: () => {
          closePalette();
          homeDispatch({ field: 'showSettingsModal', value: true });
        },
      },
    ];

    const studentItems: PaletteResult[] = store.students
      .filter((st) => {
        if (!q) return false;
        return (
          st.name.toLowerCase().includes(q) ||
          st.rollNo.toLowerCase().includes(q) ||
          st.classId.toLowerCase().includes(q) ||
          st.fatherName.toLowerCase().includes(q)
        );
      })
      .slice(0, 6)
      .map((st) => {
        const pct = st.totalDays > 0 ? Math.round((st.attendedDays / st.totalDays) * 100) : 100;
        return {
          id: `st-${st.id}`,
          group: 'Student',
          title: `${st.name} (${st.rollNo})`,
          subtitle: `Class ${st.classId} • Attendance ${pct}% • Score ${st.recentAcademicScore}% • Fee: ${st.feeStatus}`,
          badge: st.classId,
          icon: <IconUserCheck className="w-4 h-4 text-sky-500" />,
          onSelect: () => {
            if (typeof window !== 'undefined') {
              localStorage.setItem('nova_focus_student_id', st.id);
              localStorage.setItem('nova_focus_class_id', st.classId);
            }
            homeDispatch({ field: 'activeWorkspace', value: 'report_card' });
            closePalette();
          },
        };
      });

    const bookItems: PaletteResult[] = books
      .filter((b) => {
        if (!q) return false;
        return (
          b.bookTitle.toLowerCase().includes(q) ||
          b.subjectName.toLowerCase().includes(q) ||
          b.grade.includes(q) ||
          b.chapters.some((c) => c.title.toLowerCase().includes(q))
        );
      })
      .slice(0, 6)
      .map((b) => ({
        id: `bk-${b.id}`,
        group: 'Textbook',
        title: b.bookTitle,
        subtitle: `Grade ${b.grade}th • ${b.chapters.length} Units • ${b.publisher}`,
        badge: `Class ${b.grade}`,
        icon: <IconBook className="w-4 h-4 text-amber-500" />,
        onSelect: () => {
          closePalette();
          setReaderBook(b);
        },
      }));

    const filteredWorkspaces = q
      ? workspaceItems.filter(
          (w) => w.title.toLowerCase().includes(q) || w.subtitle.toLowerCase().includes(q)
        )
      : workspaceItems;

    return [...studentItems, ...bookItems, ...filteredWorkspaces];
  }, [query, store.students, books, homeDispatch]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      results[activeIndex].onSelect();
    }
  };

  return (
    <>
      {showCommandPalette && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-slate-900/50 dark:bg-black/70 backdrop-blur-sm animate-fade-in"
          onClick={closePalette}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#111520] border border-slate-200 dark:border-white/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200/80 dark:border-white/10">
              <IconSearch className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to workspace, search students by name/roll, or open any FBISE textbook..."
                className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
              >
                <IconX className="w-4 h-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
              {results.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matching students, textbooks, or campus modules found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                results.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.onSelect}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-left transition-colors ${
                        isActive
                          ? 'bg-sky-500/10 dark:bg-sky-500/20 text-slate-900 dark:text-white'
                          : 'hover:bg-slate-100/80 dark:hover:bg-white/[0.04] text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/[0.07] border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold truncate">{item.title}</span>
                            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-300 shrink-0">
                              {item.badge || item.group}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <IconChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-5 py-2.5 bg-slate-50 dark:bg-white/[0.03] border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>Esc Close</span>
              </div>
              <span className="font-mono">
                {store.students.length} Students • {books.length} Textbooks
              </span>
            </div>
          </div>
        </div>
      )}

      <TextbookReaderModal
        book={readerBook}
        isOpen={Boolean(readerBook)}
        onClose={() => setReaderBook(null)}
      />
    </>
  );
};

