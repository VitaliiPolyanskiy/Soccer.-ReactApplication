import React, { useState } from 'react';
import type { ViewState } from './types/models';
import { Layout } from './components/Layout';
import { TeamsList } from './components/TeamsList';
import { TeamForm } from './components/TeamForm';
import { PlayersList } from './components/PlayersList';
import { PlayerForm } from './components/PlayerForm';
import './app.css';

export const App: React.FC = () => {
  const [view, setView] = useState<ViewState>({ name: 'teams' });

  return (
    <Layout onNavigate={setView}>
      {view.name === 'teams' && <TeamsList onNavigate={setView} />}
      {view.name === 'team-form' && (
        <TeamForm teamId={view.id} onNavigate={setView} />
      )}
      {view.name === 'players' && <PlayersList onNavigate={setView} />}
      {view.name === 'player-form' && (
        <PlayerForm playerId={view.id} onNavigate={setView} />
      )}
    </Layout>
  );
};

export default App;