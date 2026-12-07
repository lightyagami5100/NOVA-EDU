import { IconRobot } from '@tabler/icons-react';
import { FC } from 'react';

interface Props { }

export const ChatLoader: FC<Props> = () => {
  return (
    <div className="group border-b border-slate-200/60 dark:border-white/[0.06] bg-slate-50/50 dark:bg-white/[0.02] text-slate-800 dark:text-slate-100" style={{ overflowWrap: 'anywhere' }}>
      <div className="m-auto flex gap-3.5 p-4 text-base md:max-w-2xl md:gap-4 md:py-5 lg:max-w-2xl lg:px-0 xl:max-w-3xl">
        <div className="min-w-[36px] items-start pt-0.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm">
            <IconRobot size={18} stroke={2} />
          </div>
        </div>
        <div className="flex items-center gap-3 mt-1.5">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Nova AI is thinking
          </span>
          <div className="flex space-x-1.5 items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-400 animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-400 animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-400 animate-bounce"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
