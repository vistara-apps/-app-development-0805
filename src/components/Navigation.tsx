import { Calculator, Brain, History } from 'lucide-react';
import { cn } from '../utils/cn';

type TabType = 'calculator' | 'ai-suggestions' | 'history';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const tabs = [
    { id: 'calculator' as const, label: 'Calculator', icon: Calculator },
    { id: 'ai-suggestions' as const, label: 'AI Insights', icon: Brain },
    { id: 'history' as const, label: 'History', icon: History },
  ];

  return (
    <nav className="flex space-x-1 bg-surface rounded-lg p-1">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => onTabChange(id)}
          className={cn(
            'flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-colors',
            activeTab === id
              ? 'bg-primary text-white shadow-sm'
              : 'text-text-secondary hover:text-text-primary hover:bg-background'
          )}
        >
          <Icon size={16} />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </nav>
  );
}