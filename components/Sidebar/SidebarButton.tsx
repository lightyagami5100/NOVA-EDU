import React, { FC, ReactElement } from 'react';

interface Props {
  text: string;
  icon: React.ReactNode;
  onClick: () => void;
}

export const SidebarButton: FC<Props> = ({ text, icon, onClick }) => {
  return (
    <button
      className="flex w-full cursor-pointer select-none items-center gap-3 rounded-xl py-2 px-2.5 text-xs font-medium 
      text-slate-700 hover:text-slate-900 hover:bg-slate-200/70 transition-all duration-150
      dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/[0.08]"
      onClick={onClick}
    >
      <div>{icon}</div>
      <span>{text}</span>
    </button>
  );
};
