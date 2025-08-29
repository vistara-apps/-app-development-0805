import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { AppShell } from './components/AppShell';
import { PositionCalculator } from './components/PositionCalculator';
import { AISuggestions } from './components/AISuggestions';
import { CalculationHistory } from './components/CalculationHistory';
import { Navigation } from './components/Navigation';
import { useCalculationStore } from './stores/calculationStore';

type TabType = 'calculator' | 'ai-suggestions' | 'history';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('calculator');
  const { calculations } = useCalculationStore();

  const renderContent = () => {
    switch (activeTab) {
      case 'calculator':
        return <PositionCalculator />;
      case 'ai-suggestions':
        return <AISuggestions />;
      case 'history':
        return <CalculationHistory calculations={calculations} />;
      default:
        return <PositionCalculator />;
    }
  };

  return (
    <AppShell>
      <div className="container">
        {/* Header */}
        <header className="flex items-center justify-between py-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">LeverageCalc SG9</h1>
            <p className="text-sm text-text-secondary">Optimal Position Sizing & Risk Management</p>
          </div>
          <ConnectButton />
        </header>

        {/* Navigation */}
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main Content */}
        <main className="py-6">
          {renderContent()}
        </main>
      </div>
    </AppShell>
  );
}

export default App;