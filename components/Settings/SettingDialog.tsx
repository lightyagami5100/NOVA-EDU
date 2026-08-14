import { FC, useContext, useEffect, useReducer, useRef } from 'react';

import { useTranslation } from 'next-i18next';

import { useCreateReducer } from '@/hooks/useCreateReducer';

import { getSettings, saveSettings } from '@/utils/app/settings';

import { Settings } from '@/types/settings';

import HomeContext from '@/pages/api/home/home.context';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const SettingDialog: FC<Props> = ({ open, onClose }) => {
  const { t } = useTranslation('settings');
  const settings: Settings = getSettings();
  const { state, dispatch } = useCreateReducer<Settings>({
    initialState: settings,
  });
  const { dispatch: homeDispatch } = useContext(HomeContext);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        window.addEventListener('mouseup', handleMouseUp);
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      window.removeEventListener('mouseup', handleMouseUp);
      onClose();
    };

    window.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, [onClose]);

  const handleSave = () => {
    homeDispatch({ field: 'lightMode', value: state.theme });
    homeDispatch({ field: 'longTermMemory', value: state.longTermMemory });
    localStorage.setItem('longTermMemory', state.longTermMemory); // Explicit save
    saveSettings(state);
  };

  // Render nothing if the dialog is not open.
  if (!open) {
    return <></>;
  }

  // Render the dialog.
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="fixed inset-0 z-10 overflow-hidden">
        <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
          <div
            className="hidden sm:inline-block sm:h-screen sm:align-middle"
            aria-hidden="true"
          />

          <div
            ref={modalRef}
            className="inline-block max-h-[400px] transform overflow-y-auto rounded-2xl border border-primary-500/20 glass-panel px-4 pt-5 pb-4 text-left align-bottom shadow-xl transition-all sm:my-8 sm:max-h-[600px] sm:w-full sm:max-w-lg sm:p-6 sm:align-middle"
            role="dialog"
          >
            <div className="text-lg pb-4 font-bold text-gray-100 text-glow">
              {t('Settings')}
            </div>

            <div className="text-sm font-bold mb-2 text-gray-200">
              {t('Theme')}
            </div>

            <select
              className="w-full cursor-pointer bg-[#0b1220]/50 p-3 rounded-xl border border-primary-500/30 text-gray-200 focus:outline-none focus:border-primary-500 transition-colors"
              value={state.theme}
              onChange={(event) =>
                dispatch({ field: 'theme', value: event.target.value })
              }
            >
              <option value="dark" className="bg-[#0b1220]">{t('Dark mode')}</option>
              <option value="light" className="bg-[#0b1220]">{t('Light mode')}</option>
            </select>

            <div className="text-sm font-bold mb-2 mt-4 text-gray-200">
              {t('Monthly Income')}
            </div>

            <input
              className="w-full cursor-pointer bg-[#0b1220]/50 p-3 rounded-xl border border-primary-500/30 text-gray-200 focus:outline-none focus:border-primary-500 transition-colors placeholder-gray-500"
              type="number"
              placeholder={t('Enter monthly income') || 'Enter monthly income'}
              value={state.monthlyIncome || ''}
              onChange={(event) =>
                dispatch({
                  field: 'monthlyIncome',
                  value: event.target.value ? parseFloat(event.target.value) : undefined,
                })
              }
            />

            <div className="text-sm font-bold mb-2 mt-4 text-gray-200">
              {t('Long Term Memory')}
            </div>

            <textarea
              className="w-full h-32 cursor-pointer bg-[#0b1220]/50 p-3 rounded-xl border border-primary-500/30 text-gray-200 focus:outline-none focus:border-primary-500 transition-colors placeholder-gray-500 resize-none font-mono text-sm"
              placeholder={t('Enter facts about your team, project, or self...') || 'Enter facts about your team, project, or self...'}
              value={state.longTermMemory || ''}
              onChange={(event) =>
                dispatch({
                  field: 'longTermMemory',
                  value: event.target.value,
                })
              }
            />

            <button
              type="button"
              className="w-full px-4 py-3 mt-6 border border-transparent rounded-xl shadow-lg bg-primary-600 text-white hover:bg-primary-700 focus:outline-none transition-all hover:scale-[1.02]"
              onClick={() => {
                handleSave();
                onClose();
              }}
            >
              {t('Save')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
