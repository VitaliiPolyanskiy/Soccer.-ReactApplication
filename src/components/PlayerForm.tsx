import React, { useState, useEffect } from 'react';
import { usePlayer, useSavePlayer } from '../hooks/usePlayers';
import { useTeams } from '../hooks/useTeams';
import type { ViewState } from '../types/models';

interface PlayerFormProps {
  playerId?: number;
  onNavigate: (view: ViewState) => void;
}

export const PlayerForm: React.FC<PlayerFormProps> = ({
  playerId,
  onNavigate,
}) => {
  const {
    data: existingPlayer,
    isLoading: isPlayerLoading,
    isError: isPlayerError,
    error: playerError,
  } = usePlayer(playerId);

  const { data: teams, isLoading: isTeamsLoading } = useTeams();
  const savePlayerMutation = useSavePlayer();

  const [name, setName] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [position, setPosition] = useState('');
  const [teamId, setTeamId] = useState('');

  useEffect(() => {
    if (existingPlayer) {
      setName(existingPlayer.name);
      setBirthYear(String(existingPlayer.birthYear));
      setPosition(existingPlayer.position);
      setTeamId(existingPlayer.teamId ? String(existingPlayer.teamId) : '');
    }
  }, [existingPlayer]);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    savePlayerMutation.mutate(
      {
        id: playerId ?? 0,
        name,
        birthYear: parseInt(birthYear, 10),
        position,
        teamId: teamId ? parseInt(teamId, 10) : null,
      },
      {
        onSuccess: () => onNavigate({ name: 'players' }),
        onError: () => alert('Помилка при збереженні гравця'),
      }
    );
  };

  if ((playerId && isPlayerLoading) || isTeamsLoading) {
    return <p>Завантаження...</p>;
  }

  if (isPlayerError) {
    return <p className="error-text">Помилка: {playerError.message}</p>;
  }

  return (
    <div>
      <h2>{playerId ? 'Редагувати' : 'Додати'} гравця</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="playerName">Ім'я гравця:</label>
          <input
            id="playerName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="playerYear">Рік народження:</label>
          <input
            id="playerYear"
            type="number"
            value={birthYear}
            onChange={(e) => setBirthYear(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="playerPosition">Позиція:</label>
          <input
            id="playerPosition"
            type="text"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="playerTeamId">Команда:</label>
          <select
            id="playerTeamId"
            value={teamId}
            onChange={(e) => setTeamId(e.target.value)}
          >
            <option value="">-- Без команди --</option>
            {teams?.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
        </div>

        <div className="action-buttons">
          <button type="submit" disabled={savePlayerMutation.isPending}>
            {savePlayerMutation.isPending ? 'Збереження...' : 'Зберегти'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate({ name: 'players' })}
          >
            Скасувати
          </button>
        </div>
      </form>
    </div>
  );
};