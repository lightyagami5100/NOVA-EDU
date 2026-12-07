import React, { FC, useContext, useMemo, useState } from 'react';
import {
  IconSchool,
  IconUserCheck,
  IconCalendarTime,
  IconBooks,
  IconChevronRight,
  IconBell,
  IconEdit,
  IconCash,
  IconChalkboard,
  IconSearch,
  IconBuildingSkyscraper,
} from '@tabler/icons-react';
import HomeContext from '@/pages/api/home/home.context';
import { WorkspaceType } from '@/pages/api/home/home.state';
import { useCampusData } from '@/hooks/useCampusData';
import { getMasterTextbooks } from '@/data/vault/textbookRegistry';
import { useScrollContainer } from '@/hooks/useScrollEffects';
import { AnimatedNumber, BackToTopButton, ScrollReveal } from '@/components/Common/ScrollEffects';

export const AppleSummaryHub: FC = () => {
  const {
    state: { schoolName, selectedGrade },
    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const { store, setToggle } = useCampusData();
  const { containerRef, showBackToTop, scrollToTop } = useScrollContainer();

  const [timeRange, setTimeRange] = useState<'D' | 'W' | 'M' | '6M' | 'Y'>('W');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(3);

  const booksCount = useMemo(() => getMasterTextbooks().length, []);

  // Live metrics derived from CampusStore
  const stats = useMemo(() => {
    const totalStudents = store.students.length || 1;
    const avgScore =
      store.students.reduce((acc, s) => acc + s.recentAcademicScore, 0) / totalStudents;
    const totalAttPct =
      store.students.reduce(
        (acc, s) => acc + (s.totalDays > 0 ? (s.attendedDays / s.totalDays) * 100 : 100),
        0
      ) / totalStudents;
    const barredCount = store.students.filter(
      (s) => s.totalDays > 0 && (s.attendedDays / s.totalDays) * 100 < 75
    ).length;

    const totalChap = store.syllabusPacing.reduce((a, r) => a + r.totalChapters, 0) || 1;
    const doneChap = store.syllabusPacing.reduce((a, r) => a + r.completedChapters, 0);
    const syllabusPct = Math.round((doneChap / totalChap) * 100);
    const currentWeek = Math.round((syllabusPct / 100) * 32);

    const pendingFeesCount = store.students.filter(
      (s) => s.feeStatus === 'Pending' || s.feeStatus === 'Partial'
    ).length;

    return {
      totalStudents,
      avgScore: Math.round(avgScore * 10) / 10,
      avgAttendance: Math.round(totalAttPct * 10) / 10,
      barredCount,
      syllabusPct,
      currentWeek,
      pendingFeesCount,
    };
  }, [store.students, store.syllabusPacing]);

  const weeklyAttendance = useMemo(() => {
    const base = stats.avgAttendance;
    const scale = timeRange === 'D' ? 1.01 : timeRange === 'M' ? 0.99 : timeRange === '6M' ? 0.98 : timeRange === 'Y' ? 0.97 : 1;
    const total = store.students.length;
    const clamp = (v: number) => Math.min(99, Math.max(68, Math.round(v)));
    const rows = [
      { day: 'Mon', full: 'Monday', rate: clamp((base + 3) * scale), topic: 'Kinematics & Vectors' },
      { day: 'Tue', full: 'Tuesday', rate: clamp((base + 1) * scale), topic: "Newton's 2nd Law of Motion" },
      { day: 'Wed', full: 'Wednesday', rate: clamp((base - 2) * scale), topic: 'Titration Lab & Indicators' },
      { day: 'Thu', full: 'Thursday', rate: clamp((base + 2) * scale), topic: 'Quadratic Formula Derivation' },
      { day: 'Fri', full: 'Friday', rate: clamp((base - 1) * scale), topic: 'Cell Division & Mitosis' },
      { day: 'Sat', full: 'Saturday', rate: clamp((base - 4) * scale), topic: 'Urdu & English Comprehension' },
    ];
    return rows.map((r) => ({
      ...r,
      students: `${Math.round((r.rate / 100) * total)} / ${total}`,
    }));
  }, [stats.avgAttendance, store.students.length, timeRange]);

  const navigateTo = (workspace: WorkspaceType) => {
    homeDispatch({ field: 'activeWorkspace', value: workspace });
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-full overflow-y-auto bg-[var(--canvas-bg)] text-[var(--canvas-text)] pb-36 select-none transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10 pt-6 md:pt-10 space-y-7">
        {/* TOP HEADER */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-slate-700 to-slate-900 dark:from-slate-200 dark:to-white flex items-center justify-center text-white dark:text-slate-900 font-bold text-sm shadow-sm ring-2 ring-slate-200 dark:ring-white/10">
                <span>PG</span>
              </div>
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#090a0f]" />
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                Principal Desk • {stats.totalStudents} Enrolled Students
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                {schoolName} • Grade {selectedGrade}th
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => homeDispatch({ field: 'showCommandPalette', value: true })}
              className="apple-glass-pill px-3 py-2 text-xs font-semibold flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:scale-[1.02] transition-transform"
              title="Search Campus (Ctrl+K)"
            >
              <IconSearch size={15} />
              <span className="hidden sm:inline">Quick Jump</span>
              <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-white/10">
                ⌘K
              </kbd>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('attendance')}
              className="w-10 h-10 rounded-full apple-glass-pill flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all active:scale-95 shadow-sm"
              title="Attendance & Rule 14-B Alerts"
            >
              <span className="relative">
                <IconBell size={18} stroke={1.8} />
                {stats.barredCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-[#090a0f]" />
                )}
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('admin')}
              className="w-10 h-10 rounded-full apple-glass-pill flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all active:scale-95 shadow-sm"
              title="Admin Command Center"
            >
              <IconEdit size={18} stroke={1.8} />
            </button>
          </div>
        </div>

        {/* Display Title & Quick Action Chips */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Summary
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
              Live Federal Board compliance, Rule 14-B attendance radar, and curriculum velocity
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => navigateTo('teacher')}
              className="apple-glass-pill px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 hover:border-sky-500/40"
            >
              <IconChalkboard size={14} className="text-sky-500" />
              <span>Exam Generator</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('finance')}
              className="apple-glass-pill px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 hover:border-emerald-500/40"
            >
              <IconCash size={14} className="text-emerald-500" />
              <span>Fees ({stats.pendingFeesCount} Due)</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('admin')}
              className="apple-glass-pill px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 hover:border-purple-500/40"
            >
              <IconBuildingSkyscraper size={14} className="text-purple-500" />
              <span>Admin &amp; Notices</span>
            </button>
          </div>
        </div>

        {/* APPLE HEALTH PASTEL METRIC TILES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {/* CARD 1: Academic & SLO Mastery */}
          <ScrollReveal delayMs={0}>
            <div
              onClick={() => navigateTo('report_card')}
              className="apple-tile-mint rounded-3xl p-6 md:p-7 cursor-pointer transition-all duration-200 group active:scale-[0.99]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600/15 dark:bg-emerald-400/20 text-emerald-800 dark:text-emerald-300 flex items-center justify-center">
                    <IconSchool size={18} stroke={2} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                    Academic Cohort Mean
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums group-hover:text-slate-900 dark:group-hover:text-white">
                  <span>DMC Hub</span>
                  <IconChevronRight size={15} />
                </div>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <div>
                  <div className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white font-mono">
                    <AnimatedNumber value={stats.avgScore} decimals={1} suffix="%" />
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 font-semibold mt-1">
                    Across {stats.totalStudents} Active Candidates
                  </div>
                </div>

                <div className="flex items-end gap-1.5 pb-1">
                  {[52, 64, 71, 78, 82, 85, Math.round(stats.avgScore)].map((val, idx) => (
                    <div
                      key={idx}
                      style={{ height: `${Math.max(10, val * 0.36)}px` }}
                      className={`w-2 rounded-full transition-all ${
                        idx === 6
                          ? 'bg-emerald-600 dark:bg-emerald-400'
                          : 'bg-emerald-600/30 dark:bg-emerald-400/30'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* CARD 2: FBISE 75% Attendance Radar */}
          <ScrollReveal delayMs={60}>
            <div
              onClick={() => navigateTo('attendance')}
              className="apple-tile-blue rounded-3xl p-6 md:p-7 cursor-pointer transition-all duration-200 group active:scale-[0.99]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-blue-600/15 dark:bg-blue-400/20 text-blue-800 dark:text-blue-300 flex items-center justify-center">
                    <IconUserCheck size={18} stroke={2} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                    75% Attendance Radar
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums group-hover:text-slate-900 dark:group-hover:text-white">
                  <span>Roll Call</span>
                  <IconChevronRight size={15} />
                </div>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <div>
                  <div className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white font-mono">
                    <AnimatedNumber value={stats.avgAttendance} decimals={1} suffix="%" />
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 font-semibold mt-1">
                    {stats.barredCount} Flagged under Rule 14-B
                  </div>
                </div>

                <div className="flex items-end gap-1.5 pb-1">
                  {[80, 85, 88, 86, 91, 89, Math.round(stats.avgAttendance)].map((val, idx) => (
                    <div
                      key={idx}
                      style={{ height: `${Math.max(10, val * 0.36)}px` }}
                      className={`w-2 rounded-full transition-all ${
                        idx === 6
                          ? 'bg-blue-600 dark:bg-blue-400'
                          : 'bg-blue-600/30 dark:bg-blue-400/30'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* CARD 3: Syllabus Target Pacing */}
          <ScrollReveal delayMs={120}>
            <div
              onClick={() => navigateTo('admin')}
              className="apple-tile-amber rounded-3xl p-6 md:p-7 cursor-pointer transition-all duration-200 group active:scale-[0.99]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-600/15 dark:bg-amber-400/20 text-amber-800 dark:text-amber-300 flex items-center justify-center">
                    <IconCalendarTime size={18} stroke={2} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                    Syllabus Target Pacing
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums group-hover:text-slate-900 dark:group-hover:text-white">
                  <span>{stats.syllabusPct}% Done</span>
                  <IconChevronRight size={15} />
                </div>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <div>
                  <div className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white font-mono tabular-nums">
                    Week <AnimatedNumber value={stats.currentWeek} /> of 32
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 font-semibold mt-1">
                    {store.publishedExams.length} Teacher Exams Published
                  </div>
                </div>

                <div className="w-24 bg-amber-600/20 dark:bg-amber-400/20 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-amber-600 dark:bg-amber-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${stats.syllabusPct}%` }}
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* CARD 4: Curriculum Bookshelf */}
          <ScrollReveal delayMs={180}>
            <div
              onClick={() => navigateTo('bookshelf')}
              className="apple-tile-rose rounded-3xl p-6 md:p-7 cursor-pointer transition-all duration-200 group active:scale-[0.99]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-rose-600/15 dark:bg-rose-400/20 text-rose-800 dark:text-rose-300 flex items-center justify-center">
                    <IconBooks size={18} stroke={2} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                    Curriculum Bookshelf
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums group-hover:text-slate-900 dark:group-hover:text-white">
                  <span>Open Locker</span>
                  <IconChevronRight size={15} />
                </div>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <div>
                  <div className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white font-mono tabular-nums">
                    <AnimatedNumber value={booksCount} /> Books
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 font-semibold mt-1">
                    NBF &amp; Punjab Board (Grades 9–12)
                  </div>
                </div>

                <div className="flex -space-x-2">
                  <div className="w-7 h-9 rounded-lg bg-blue-500 shadow-md transform -rotate-6 border border-white/40 group-hover:-rotate-12 transition-transform" />
                  <div className="w-7 h-9 rounded-lg bg-amber-500 shadow-md border border-white/40 group-hover:-translate-y-1 transition-transform" />
                  <div className="w-7 h-9 rounded-lg bg-emerald-500 shadow-md transform rotate-6 border border-white/40 group-hover:rotate-12 transition-transform" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* WEEKLY ATTENDANCE INTERACTIVE CHART */}
        {store.toggles.showAttendanceRadar && (
          <ScrollReveal delayMs={80}>
            <div className="apple-glass-card p-6 md:p-8 rounded-3xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Campus Attendance Pulse ({timeRange})
                  </div>
                  <div className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white flex flex-wrap items-center gap-3 mt-1 font-mono tabular-nums">
                    <span>Avg: {stats.avgAttendance}%</span>
                    <span
                      className={`text-xs font-sans font-bold px-3 py-1 rounded-full border ${
                        stats.avgAttendance >= 75
                          ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                          : 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/20'
                      }`}
                    >
                      {(stats.avgAttendance - 75).toFixed(1)}% vs FBISE 75% rule
                    </span>
                  </div>
                </div>

                <div className="apple-segmented-control inline-flex items-center p-1 gap-1 self-start sm:self-auto">
                  {(['D', 'W', 'M', '6M', 'Y'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setTimeRange(r)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all ${
                        timeRange === r
                          ? 'apple-segmented-active'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <div className="relative h-44 flex items-end justify-between px-3 md:px-6 border-b border-slate-200/80 dark:border-white/10 pb-2">
                  <div className="absolute left-0 right-0 top-[25%] border-b border-dashed border-red-500/50 flex items-center justify-between px-2 pointer-events-none">
                    <span className="text-[10px] font-mono text-red-500 font-bold bg-red-500/10 px-1.5 py-0.5 rounded">
                      75% FBISE Threshold
                    </span>
                    <span className="text-[10px] font-mono text-red-500 opacity-70">Rule 14-B</span>
                  </div>

                  {weeklyAttendance.map((item, idx) => {
                    const isSelected = selectedDayIndex === idx;
                    const barHeight = `${(item.rate / 100) * 140}px`;
                    return (
                      <button
                        type="button"
                        key={item.day}
                        onClick={() => setSelectedDayIndex(idx)}
                        className="flex flex-col items-center gap-2 cursor-pointer group z-10"
                      >
                        <div className="relative flex items-end justify-center w-8 md:w-10">
                          <div
                            style={{ height: barHeight }}
                            className={`w-6 md:w-7 rounded-full transition-all duration-300 ${
                              isSelected
                                ? 'bg-blue-600 dark:bg-blue-500 shadow-md scale-105'
                                : 'bg-blue-600/30 dark:bg-blue-400/30 hover:bg-blue-600/50'
                            }`}
                          />
                        </div>
                        <span
                          className={`text-xs font-medium transition-colors ${
                            isSelected ? 'text-slate-900 dark:text-white font-bold' : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {item.day}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 p-3 rounded-2xl apple-glass-subtle flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                    <span className="font-semibold text-slate-800 dark:text-slate-200 shrink-0">
                      {weeklyAttendance[selectedDayIndex].full}:
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 truncate">
                      {weeklyAttendance[selectedDayIndex].topic}
                    </span>
                  </div>
                  <div className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white shrink-0 ml-2">
                    {weeklyAttendance[selectedDayIndex].students} ({weeklyAttendance[selectedDayIndex].rate}%)
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* LIVE CAMPUS ACTIVITY FEED */}
        <ScrollReveal delayMs={80}>
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-1">
              Live Campus Activity Feed
            </div>

            <div className="apple-inset-group">
              {store.activityFeed.slice(0, 5).map((item) => {
                const badgeColors =
                  item.badgeTone === 'emerald'
                    ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/15'
                    : item.badgeTone === 'rose'
                    ? 'text-rose-700 dark:text-rose-300 bg-rose-500/15'
                    : item.badgeTone === 'sky'
                    ? 'text-sky-700 dark:text-sky-300 bg-sky-500/15'
                    : 'text-amber-700 dark:text-amber-300 bg-amber-500/15';

                return (
                  <div
                    key={item.id}
                    onClick={() => navigateTo(item.targetWorkspace)}
                    className="apple-inset-row cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-500 text-white font-semibold text-xs flex items-center justify-center shadow-sm shrink-0">
                        {item.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5 flex-wrap">
                          <span>{item.actor}</span>
                          {item.badgeText && (
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${badgeColors}`}>
                              {item.badgeText}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {item.roleOrDept}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500 font-mono tabular-nums shrink-0 ml-2">
                      <span>{item.timeLabel}</span>
                      <IconChevronRight size={14} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* PERSISTENT INSTITUTIONAL SWITCHES */}
        <ScrollReveal delayMs={80}>
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-1">
              Institutional Settings &amp; Toggles (Saved)
            </div>

            <div className="apple-inset-group">
              <div className="apple-inset-row">
                <div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    Show FBISE 75% Attendance Radar on Dashboard
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Enforces automated daily Rule 14-B bar calculations
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Toggle Attendance Radar"
                  onClick={() => setToggle('showAttendanceRadar', !store.toggles.showAttendanceRadar)}
                  className={`apple-switch ${store.toggles.showAttendanceRadar ? 'active' : ''}`}
                >
                  <div className="apple-switch-thumb" />
                </button>
              </div>

              <div className="apple-inset-row">
                <div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    Bilingual English + Urdu Parent WhatsApp Alerts
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Appends Nastaliq Urdu summaries to attendance, fee, and DMC dispatches
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Toggle WhatsApp Bilingual Alerts"
                  onClick={() => setToggle('autoWhatsAppAlerts', !store.toggles.autoWhatsAppAlerts)}
                  className={`apple-switch ${store.toggles.autoWhatsAppAlerts ? 'active' : ''}`}
                >
                  <div className="apple-switch-thumb" />
                </button>
              </div>

              <div className="apple-inset-row">
                <div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    Strict 30% K / 50% U / 20% A Table of Specifications Guard
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Ensures generated exam papers comply with Bloom&apos;s Taxonomy
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Toggle TOS Guard"
                  onClick={() => setToggle('strictTosGuard', !store.toggles.strictTosGuard)}
                  className={`apple-switch ${store.toggles.strictTosGuard ? 'active' : ''}`}
                >
                  <div className="apple-switch-thumb" />
                </button>
              </div>

              <div className="apple-inset-row">
                <div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-white">
                    Offline Computer Lab Fallback Mode
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Uses local Ollama &amp; built-in FBISE engines when internet is unavailable
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Toggle Offline Lab Fallback"
                  onClick={() => setToggle('offlineLabFallback', !store.toggles.offlineLabFallback)}
                  className={`apple-switch ${store.toggles.offlineLabFallback ? 'active' : ''}`}
                >
                  <div className="apple-switch-thumb" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <BackToTopButton visible={showBackToTop} onClick={scrollToTop} />
    </div>
  );
};
