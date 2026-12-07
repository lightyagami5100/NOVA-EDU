import React, { FC, useContext } from 'react';
import {
  IconActivity,
  IconBooks,
  IconChalkboard,
  IconSchool,
  IconUserCheck,
  IconFileCertificate,
  IconCash,
  IconBuildingSkyscraper,
  IconMessageChatbot,
} from '@tabler/icons-react';
import HomeContext from '@/pages/api/home/home.context';
import { WorkspaceType } from '@/pages/api/home/home.state';
import { useWorkspaceScrollListener } from '@/hooks/useScrollEffects';

export const AppleFloatingTabBar: FC = () => {
  const {
    state: { activeWorkspace },
    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const scrollState = useWorkspaceScrollListener();
  const isChat = activeWorkspace === 'chat';
  const isTucked = !isChat && scrollState.scrollDirection === 'down' && scrollState.scrollTop > 140;

  const tabs: {
    id: WorkspaceType;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'summary', label: 'Summary', icon: <IconActivity size={19} stroke={2.1} /> },
    { id: 'bookshelf', label: 'Books', icon: <IconBooks size={19} stroke={2} /> },
    { id: 'teacher', label: 'Teacher', icon: <IconChalkboard size={19} stroke={2} /> },
    { id: 'student', label: 'Student', icon: <IconSchool size={19} stroke={2} /> },
    { id: 'attendance', label: 'Attendance', icon: <IconUserCheck size={19} stroke={2} /> },
    { id: 'report_card', label: 'DMC', icon: <IconFileCertificate size={19} stroke={2} /> },
    { id: 'finance', label: 'Fees', icon: <IconCash size={19} stroke={2} /> },
    { id: 'admin', label: 'Admin', icon: <IconBuildingSkyscraper size={19} stroke={2} /> },
    { id: 'chat', label: 'AI Chat', icon: <IconMessageChatbot size={19} stroke={2} /> },
  ];

  return (
    <nav
      aria-label="Campus quick dock"
      className={`no-print fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[94vw] overflow-x-auto no-scrollbar bg-white/90 dark:bg-[#0c0e14]/90 backdrop-blur-2xl border border-slate-200/80 dark:border-white/[0.12] shadow-[0_12px_40px_rgba(0,0,0,0.16)] dark:shadow-[0_16px_50px_rgba(0,0,0,0.6)] rounded-full p-1.5 sm:p-2 flex items-center gap-1 transition-all duration-300 ${
        isChat
          ? 'translate-y-28 opacity-0 pointer-events-none'
          : isTucked
          ? 'translate-y-3 opacity-85 scale-[0.96]'
          : 'translate-y-0 opacity-100 scale-100'
      }`}
    >
      {tabs.map((tab) => {
        const isActive = activeWorkspace === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => homeDispatch({ field: 'activeWorkspace', value: tab.id })}
            title={tab.label}
            aria-label={tab.label}
            className={`relative group transition-all duration-300 ease-out flex items-center justify-center shrink-0 ${
              isActive
                ? 'px-3.5 sm:px-4 py-2 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-lg shadow-black/20 dark:shadow-white/10 gap-1.5 font-semibold text-xs tracking-tight'
                : 'w-9 h-9 sm:w-10 sm:h-10 rounded-full text-slate-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.08] active:scale-95'
            }`}
          >
            {tab.icon}
            {isActive && (
              <span className="whitespace-nowrap font-medium">
                {tab.label}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
};
