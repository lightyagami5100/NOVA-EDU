import React, { FC, useContext, useMemo } from 'react';
import {
  IconSchool,
  IconChalkboard,
  IconBuildingSkyscraper,
  IconMessageChatbot,
  IconPrinter,
  IconBook,
  IconUserCheck,
  IconFileCertificate,
  IconSun,
  IconMoon,
  IconActivity,
  IconBooks,
  IconCash,
  IconSearch,
  IconSettings,
} from '@tabler/icons-react';
import HomeContext from '@/pages/api/home/home.context';
import { WorkspaceType } from '@/pages/api/home/home.state';
import { FBISE_GRADES } from '@/data/fbiseCurriculum';
import { getMasterTextbooks } from '@/data/vault/textbookRegistry';
import { getSettings, saveSettings } from '@/utils/app/settings';
import { useWorkspaceScrollListener } from '@/hooks/useScrollEffects';

export const CampusNavbar: FC = () => {
  const {
    state: {
      activeWorkspace,
      schoolName,
      selectedGrade,
      lightMode,
      models,
    },
    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const isDark = lightMode === 'dark';
  const scrollState = useWorkspaceScrollListener();
  const bookCount = useMemo(() => getMasterTextbooks().length, []);
  const settings = typeof window !== 'undefined' ? getSettings() : { theme: lightMode };
  const hasCloudKey = Boolean(settings.cloudAI?.apiKey?.trim());
  const isCloudServed = Boolean(models && models.length > 0 && models.every((m) => !m.size));
  const aiStatus =
    models && models.length > 0 && !isCloudServed
      ? { label: 'Ollama Live', dotClass: 'bg-emerald-500 dark:bg-emerald-400', textClass: 'text-emerald-700 dark:text-emerald-400' }
      : isCloudServed || hasCloudKey
      ? { label: 'Cloud AI', dotClass: 'bg-sky-500 dark:bg-sky-400', textClass: 'text-sky-700 dark:text-sky-400' }
      : { label: 'Offline Engine', dotClass: 'bg-amber-500 dark:bg-amber-400', textClass: 'text-amber-700 dark:text-amber-400' };

  const handleToggleTheme = () => {
    const newTheme = isDark ? 'light' : 'dark';
    homeDispatch({ field: 'lightMode', value: newTheme });
    const current = getSettings();
    saveSettings({ ...current, theme: newTheme });
  };

  const navItems: {
    id: WorkspaceType;
    label: string;
    icon: React.ReactNode;
    badge?: string;
  }[] = [
    {
      id: 'summary',
      label: 'Summary',
      icon: <IconActivity className="w-3.5 h-3.5" />,
    },
    {
      id: 'bookshelf',
      label: 'Books',
      icon: <IconBooks className="w-3.5 h-3.5" />,
      badge: `${bookCount}`,
    },
    {
      id: 'teacher',
      label: 'Teacher',
      icon: <IconChalkboard className="w-3.5 h-3.5" />,
    },
    {
      id: 'student',
      label: 'Student',
      icon: <IconSchool className="w-3.5 h-3.5" />,
    },
    {
      id: 'attendance',
      label: 'Attendance',
      icon: <IconUserCheck className="w-3.5 h-3.5" />,
    },
    {
      id: 'report_card',
      label: 'DMC',
      icon: <IconFileCertificate className="w-3.5 h-3.5" />,
    },
    {
      id: 'finance',
      label: 'Fees',
      icon: <IconCash className="w-3.5 h-3.5" />,
    },
    {
      id: 'admin',
      label: 'Admin',
      icon: <IconBuildingSkyscraper className="w-3.5 h-3.5" />,
    },
    {
      id: 'chat',
      label: 'AI Chat',
      icon: <IconMessageChatbot className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <header
      className={`no-print w-full apple-glass border-b border-slate-200/80 dark:border-white/[0.08] z-40 sticky top-0 px-3 sm:px-5 lg:px-7 transition-all duration-200 ${
        scrollState.isScrolled
          ? 'py-2 shadow-md dark:shadow-[0_8px_32px_rgba(0,0,0,0.55)]'
          : 'py-2.5 sm:py-3 shadow-sm dark:shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        {/* Left: Brand / School Identity */}
        <button
          type="button"
          onClick={() => homeDispatch({ field: 'activeWorkspace', value: 'summary' })}
          className="flex items-center gap-2.5 text-left group shrink-0"
        >
          <div className="w-9 h-9 rounded-2xl bg-slate-100 dark:bg-white/[0.08] border border-slate-200 dark:border-white/15 flex items-center justify-center shadow-sm backdrop-blur-xl group-hover:scale-105 transition-transform">
            <IconBook className="w-4 h-4 text-slate-800 dark:text-sky-400" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                NOVA
              </span>
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-full bg-slate-200/80 dark:bg-white/[0.08] text-slate-700 dark:text-white/70 border border-slate-300/50 dark:border-white/10">
                FBISE
              </span>
            </div>
            <span className="hidden sm:block text-[11px] text-slate-500 dark:text-white/50 font-medium truncate max-w-[140px] xl:max-w-[210px]">
              {schoolName || 'Army Public School & College Pothwar'}
            </span>
          </div>
        </button>

        {/* Center: Apple Glass Segmented Control (Desktop & Tablet) */}
        <nav
          aria-label="Primary campus workspaces"
          className="hidden md:flex apple-segmented-control items-center p-1 gap-0.5 max-w-[58vw] overflow-x-auto no-scrollbar"
        >
          {navItems.map((item) => {
            const isActive = activeWorkspace === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => homeDispatch({ field: 'activeWorkspace', value: item.id })}
                className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 shrink-0 ${
                  isActive
                    ? 'apple-segmented-active font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-black/[0.04] dark:text-white/60 dark:hover:text-white dark:hover:bg-white/[0.06]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`hidden xl:inline-block text-[9px] px-1.5 py-0.5 rounded-full font-mono font-medium ${
                      isActive
                        ? 'bg-sky-500/15 dark:bg-sky-500/25 text-sky-700 dark:text-sky-200 border border-sky-400/30'
                        : 'bg-slate-200/60 dark:bg-white/10 text-slate-600 dark:text-white/40'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Cmd+K Search, Grade Selector, AI Status, Settings, Theme & Print */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Cmd+K Command Palette Trigger */}
          <button
            type="button"
            onClick={() => homeDispatch({ field: 'showCommandPalette', value: true })}
            title="Search students, books & tools (Ctrl+K)"
            className="apple-glass-pill flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-slate-600 dark:text-white/70 hover:text-slate-900 dark:hover:text-white transition-all active:scale-95"
          >
            <IconSearch className="w-3.5 h-3.5" />
            <span className="hidden xl:inline text-[11px] font-medium">Search</span>
            <kbd className="hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-white/60">
              ⌘K
            </kbd>
          </button>

          {/* Always-visible Grade Selector */}
          <div className="apple-glass-pill flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-slate-700 dark:text-white/70">
            <span className="hidden sm:inline text-slate-400 dark:text-white/40 text-[11px] font-medium">
              Grade:
            </span>
            <select
              aria-label="Select active grade"
              value={selectedGrade || '10'}
              onChange={(e) => homeDispatch({ field: 'selectedGrade', value: e.target.value })}
              className="bg-transparent text-slate-800 dark:text-white font-semibold focus:outline-none cursor-pointer text-xs pr-1"
            >
              {FBISE_GRADES.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.id}th ({Number(g.id) <= 10 ? 'SSC' : 'HSSC'})
                </option>
              ))}
            </select>
          </div>

          {/* Live AI Status Indicator */}
          <button
            type="button"
            onClick={() => homeDispatch({ field: 'showSettingsModal', value: true })}
            title="Configure Ollama / Cloud AI Engine"
            className={`apple-glass-pill hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold ${aiStatus.textClass}`}
          >
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${aiStatus.dotClass}`} />
              <span className={`relative inline-flex rounded-full h-2 w-2 ${aiStatus.dotClass}`} />
            </span>
            <span className="font-mono text-[11px] hidden lg:inline">{aiStatus.label}</span>
          </button>

          {/* Institutional Settings Modal Trigger */}
          <button
            type="button"
            onClick={() => homeDispatch({ field: 'showSettingsModal', value: true })}
            title="Campus & AI Settings"
            aria-label="Campus & AI Settings"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full apple-glass-pill flex items-center justify-center text-slate-600 dark:text-white/70 hover:text-slate-900 dark:hover:text-white transition-all active:scale-95"
          >
            <IconSettings className="w-4 h-4" />
          </button>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={handleToggleTheme}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full apple-glass-pill flex items-center justify-center text-slate-600 dark:text-white/70 hover:text-slate-900 dark:hover:text-white transition-all active:scale-95"
          >
            {isDark ? (
              <IconSun className="w-4 h-4 text-amber-300" />
            ) : (
              <IconMoon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Quick Print Button */}
          <button
            type="button"
            onClick={() => window.print()}
            title="Print active document"
            aria-label="Print active document"
            className="hidden sm:flex w-9 h-9 rounded-full apple-glass-pill items-center justify-center text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white transition-all active:scale-95"
          >
            <IconPrinter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scroll Progress Luminescence Ribbon */}
      <div
        className="nova-scroll-ribbon"
        style={{
          width: `${scrollState.scrollProgress}%`,
          opacity: scrollState.scrollProgress > 1 ? 1 : 0,
        }}
      />
    </header>
  );
};
