import { IconRobot } from '@tabler/icons-react';
import { FC } from 'react';

interface Props { }

export const ChatLoader: FC<Props> = () => {
  return (
    <div className="group border-b border-gray-200 bg-gray-50/90 text-gray-800 dark:border-[#1b2a4a] dark:bg-[#0f1d35]/95 dark:text-gray-100" style={{ overflowWrap: 'anywhere' }}>
      <div className="m-auto flex gap-3 p-3 text-base md:max-w-2xl md:gap-4 md:py-4 lg:max-w-2xl lg:px-0 xl:max-w-3xl">
        <div className="min-w-[40px] items-end">
          <div className="flex h-8 w-8 items-center justify-center rounded-none bg-acid text-black font-bold">
            <IconRobot size={20} stroke={2.5} />
          </div>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="font-mono text-xs text-primary-400 animate-pulse">
            {'>'} SYSTEM_PROCESSING
          </span>
          <div className="flex space-x-1">
            <div className="w-1 h-3 bg-acid animate-[pulse_1s_ease-in-out_infinite]"></div>
            <div className="w-1 h-3 bg-acid animate-[pulse_1s_ease-in-out_0.2s_infinite]"></div>
            <div className="w-1 h-3 bg-acid animate-[pulse_1s_ease-in-out_0.4s_infinite]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
