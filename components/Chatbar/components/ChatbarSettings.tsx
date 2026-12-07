import { IconFileExport, IconSettings, IconChartBar, IconVolume, IconVolumeOff, IconPalette } from '@tabler/icons-react';
import { useSoundEffects } from '@/hooks/useSoundEffects';
import { getSettings, saveSettings } from '@/utils/app/settings';
import { useContext, useState } from 'react';

import { useTranslation } from 'next-i18next';

import HomeContext from '@/pages/api/home/home.context';

import dynamic from 'next/dynamic';

const SettingDialog = dynamic(() => import('@/components/Settings/SettingDialog').then(mod => mod.SettingDialog), {
  loading: () => <></>,
  ssr: false
});

import { FinancialDashboard } from '@/components/Settings/FinancialDashboard';

import { Import } from '../../Settings/Import';
import { SidebarButton } from '../../Sidebar/SidebarButton';
import ChatbarContext from '../Chatbar.context';
import { ClearConversations } from './ClearConversations';

export const ChatbarSettings = () => {
  const { t } = useTranslation('sidebar');
  const [isSettingDialogOpen, setIsSettingDialog] = useState<boolean>(false);
  const { isMuted, toggleMute } = useSoundEffects();

  const {
    state: {
      lightMode,
      conversations,
      showDashboard,
      themeStyle,
    },
    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const {
    handleClearConversations,
    handleImportConversations,
    handleExportData,
  } = useContext(ChatbarContext);

  return (
    <div className="flex flex-col items-center space-y-1 border-t border-slate-200/80 dark:border-white/10 pt-1 text-sm">
      {conversations.length > 0 ? (
        <ClearConversations onClearConversations={handleClearConversations} />
      ) : null}

      <Import onImport={handleImportConversations} />

      <SidebarButton
        text={t('Export data')}
        icon={<IconFileExport size={18} />}
        onClick={() => handleExportData()}
      />

      <SidebarButton
        text={t('Campus Fees & Budget')}
        icon={<IconChartBar size={18} />}
        onClick={() => homeDispatch({ field: 'activeWorkspace', value: 'finance' })}
      />




      <SidebarButton
        text={isMuted ? t('Unmute Sounds') : t('Mute Sounds')}
        icon={isMuted ? <IconVolumeOff size={18} /> : <IconVolume size={18} />}
        onClick={toggleMute}
      />

      <SidebarButton
        text={t('Settings')}
        icon={<IconSettings size={18} />}
        onClick={() => setIsSettingDialog(true)}
      />

      <SettingDialog
        open={isSettingDialogOpen}
        onClose={() => {
          setIsSettingDialog(false);
        }}
      />


      <div className="pt-2 text-center text-xs text-gray-500 opacity-50 dark:text-gray-400">
        Created By Abdul Rahman
      </div>
    </div>
  );
};
