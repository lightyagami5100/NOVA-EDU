import { FC, useContext, useEffect, useRef } from 'react';
import { useTranslation } from 'next-i18next';
import toast from 'react-hot-toast';
import { IconX, IconRefresh, IconDownload } from '@tabler/icons-react';

import { useCreateReducer } from '@/hooks/useCreateReducer';
import { getSettings, saveSettings } from '@/utils/app/settings';
import { exportData } from '@/utils/app/importExport';
import { Settings } from '@/types/settings';
import HomeContext from '@/pages/api/home/home.context';
import { useCampusData } from '@/hooks/useCampusData';
import { FBISE_GRADES } from '@/data/fbiseCurriculum';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const SettingDialog: FC<Props> = ({ open, onClose }) => {
  const { t } = useTranslation('settings');
  const {
    state: { schoolName, selectedGrade, lightMode, longTermMemory },
    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const { resetCampusDemoData } = useCampusData();

  const initialSettings: Settings =
    typeof window !== 'undefined' ? getSettings() : { theme: 'dark', themeStyle: 'modern' };

  const { state, dispatch } = useCreateReducer<Settings>({
    initialState: {
      ...initialSettings,
      theme: lightMode,
      schoolName: initialSettings.schoolName || schoolName,
      defaultGrade: initialSettings.defaultGrade || selectedGrade,
      longTermMemory: initialSettings.longTermMemory ?? longTermMemory,
      cloudAI: initialSettings.cloudAI || { provider: 'ollama', apiKey: '', model: '' },
    },
  });

  const modalRef = useRef<HTMLDivElement>(null);

  // Sync local state when modal opens
  useEffect(() => {
    if (!open) return;
    const latest = getSettings();
    dispatch({ field: 'theme', value: lightMode });
    dispatch({ field: 'schoolName', value: schoolName });
    dispatch({ field: 'defaultGrade', value: selectedGrade });
    dispatch({ field: 'longTermMemory', value: longTermMemory || latest.longTermMemory || '' });
    dispatch({ field: 'cloudAI', value: latest.cloudAI || { provider: 'ollama', apiKey: '', model: '' } });
  }, [open, lightMode, schoolName, selectedGrade, longTermMemory, dispatch]);

  // Attach click-outside & Escape listener ONLY when dialog is open
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const handleMouseDown = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleMouseDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleMouseDown);
    };
  }, [open, onClose]);

  const handleSave = () => {
    homeDispatch({ field: 'lightMode', value: state.theme });
    if (state.schoolName?.trim()) {
      homeDispatch({ field: 'schoolName', value: state.schoolName.trim() });
      localStorage.setItem('schoolName', state.schoolName.trim());
    }
    if (state.defaultGrade) {
      homeDispatch({ field: 'selectedGrade', value: state.defaultGrade });
      localStorage.setItem('selectedGrade', state.defaultGrade);
    }
    if (state.longTermMemory !== undefined) {
      homeDispatch({ field: 'longTermMemory', value: state.longTermMemory });
      localStorage.setItem('longTermMemory', state.longTermMemory);
    }
    saveSettings(state);
    toast.success('Campus & AI settings saved');
  };

  if (!open) return null;

  const cloudAI = state.cloudAI || { provider: 'ollama', apiKey: '', model: '' };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/55 dark:bg-black/75 backdrop-blur-sm animate-fade-in">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label="Campus & AI Settings"
        className="w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#111520] border border-slate-200 dark:border-white/15 p-6 shadow-2xl space-y-5"
      >
        <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 pb-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Campus & AI Engine Settings
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Configure institutional branding, theme, and optional Cloud AI fallback
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
          >
            <IconX className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              Institution / Campus Name
            </label>
            <input
              type="text"
              className="apple-input w-full"
              value={state.schoolName || ''}
              onChange={(e) => dispatch({ field: 'schoolName', value: e.target.value })}
              placeholder="Army Public School and College Pothwar"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              {t('Theme')}
            </label>
            <select
              className="apple-input w-full cursor-pointer"
              value={state.theme}
              onChange={(e) => dispatch({ field: 'theme', value: e.target.value })}
            >
              <option value="dark">{t('Dark mode')}</option>
              <option value="light">{t('Light mode')}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              Default FBISE Grade
            </label>
            <select
              className="apple-input w-full cursor-pointer"
              value={state.defaultGrade || '10'}
              onChange={(e) => dispatch({ field: 'defaultGrade', value: e.target.value })}
            >
              {FBISE_GRADES.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Cloud AI Fallback Configuration */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              AI Inference Engine
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Local Ollama runs automatically when available
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                Primary Provider
              </label>
              <select
                className="apple-input w-full cursor-pointer"
                value={cloudAI.provider}
                onChange={(e) =>
                  dispatch({
                    field: 'cloudAI',
                    value: { ...cloudAI, provider: e.target.value as any },
                  })
                }
              >
                <option value="ollama">Local Ollama (Offline Lab)</option>
                <option value="gemini">Google Gemini (2.5 Flash)</option>
                <option value="openai">OpenAI (GPT-4o mini)</option>
                <option value="groq">Groq (Llama 3.3 70B)</option>
                <option value="openrouter">OpenRouter</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                Cloud API Key (Optional)
              </label>
              <input
                type="password"
                className="apple-input w-full"
                placeholder="Paste key for Cloud Chat / Vision OCR"
                value={cloudAI.apiKey || ''}
                onChange={(e) =>
                  dispatch({
                    field: 'cloudAI',
                    value: { ...cloudAI, apiKey: e.target.value },
                  })
                }
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
            {t('Long Term Memory')} (Campus Context)
          </label>
          <textarea
            className="apple-input w-full h-24 resize-none font-mono text-xs"
            placeholder="e.g., FBISE Centre #2140, Academic Session 2026-27, Morning Shift..."
            value={state.longTermMemory || ''}
            onChange={(e) => dispatch({ field: 'longTermMemory', value: e.target.value })}
          />
        </div>

        {/* Data Management Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/80 dark:border-white/10">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                exportData();
                toast.success('Full workspace backup exported');
              }}
              className="apple-btn-secondary px-3 py-1.5 text-xs"
            >
              <IconDownload className="w-3.5 h-3.5" />
              Export Backup
            </button>
            <button
              type="button"
              onClick={() => {
                resetCampusDemoData();
                toast.success('Campus demo roster & records restored');
              }}
              className="apple-btn-secondary px-3 py-1.5 text-xs text-rose-600 dark:text-rose-400"
            >
              <IconRefresh className="w-3.5 h-3.5" />
              Reset Demo Data
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              handleSave();
              onClose();
            }}
            className="apple-btn-brand px-6 py-2 text-xs"
          >
            {t('Save')} Settings
          </button>
        </div>
      </div>
    </div>
  );
};
