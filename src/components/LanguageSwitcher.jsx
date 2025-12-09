import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const LanguageSwitcher = () => {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className="relative group">
      <button
        className="flex items-center gap-2 px-3 py-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-sm font-medium"
        onClick={() => changeLanguage(language === 'zh' ? 'en' : 'zh')}
        title={language === 'zh' ? 'Switch to English' : '切换到中文'}
      >
        <Globe className="w-4 h-4" />
        <span className="hidden sm:inline">{language === 'zh' ? '中文' : 'English'}</span>
        <span className="sm:hidden">{language === 'zh' ? '中' : 'EN'}</span>
      </button>
    </div>
  );
};

