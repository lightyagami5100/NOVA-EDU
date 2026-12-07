import { IconX } from '@tabler/icons-react';
import { FC, useEffect, useState } from 'react';

import { useTranslation } from 'next-i18next';

interface Props {
  placeholder: string;
  searchTerm: string;
  onSearch: (searchTerm: string) => void;
}
const Search: FC<Props> = ({ placeholder, searchTerm, onSearch }) => {
  const { t } = useTranslation('sidebar');
  const [localTerm, setLocalTerm] = useState(searchTerm);

  // Sync local term if parent updates it externally (e.g. clearing search)
  useEffect(() => {
    setLocalTerm(searchTerm);
  }, [searchTerm]);

  // Debounce the callback
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localTerm !== searchTerm) {
        onSearch(localTerm);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [localTerm, searchTerm, onSearch]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalTerm(e.target.value);
  };

  const clearSearch = () => {
    setLocalTerm('');
    onSearch('');
  };

  return (
    <div className="relative flex items-center">
      <input
        className="w-full flex-1 rounded-xl border px-3.5 py-2 pr-9 text-xs 
          border-slate-200/80 bg-slate-100/80 text-slate-900 placeholder-slate-400 
          dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder-slate-500 
          focus:outline-none focus:border-slate-400 dark:focus:border-white/25 transition-all"
        type="text"
        placeholder={t(placeholder) || ''}
        value={localTerm}
        onChange={handleSearchChange}
      />

      {localTerm && (
        <IconX
          className="absolute right-4 cursor-pointer text-gray-400 hover:text-gray-500 dark:text-neutral-300 dark:hover:text-neutral-400"
          size={18}
          onClick={clearSearch}
        />
      )}
    </div>
  );
};

export default Search;
