import React, { useState, useEffect } from 'react';
import { useTeam, useSaveTeam } from '../hooks/useTeams';
import type { ViewState } from '../types/models';

interface TeamFormProps {
  teamId?: number;
  onNavigate: (view: ViewState) => void;
}

export const TeamForm: React.FC<TeamFormProps> = ({ teamId, onNavigate }) => {
  const { data: existingTeam, isLoading, isError, error } = useTeam(teamId);
  const saveTeamMutation = useSaveTeam();

  const [name, setName] = useState('');
  const [coach, setCoach] = useState('');

  useEffect(() => {
    if (existingTeam) {
      setName(existingTeam.name);
      setCoach(existingTeam.coach);
    }
  }, [existingTeam]);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    saveTeamMutation.mutate(
      {
        id: teamId ?? 0,
        name,
        coach,
      },
      {
        onSuccess: () => onNavigate({ name: 'teams' }),
        onError: () => alert('Помилка при збереженні команди'),
      }
    );
  };

  if (teamId && isLoading) return <p>Завантаження...</p>;
  if (isError) return <p className="error-text">Помилка: {error.message}</p>;

  return (
    <div>
      <h2>{teamId ? 'Редагувати' : 'Додати'} команду</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="teamName">Назва команди:</label>
          <input
            id="teamName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="teamCoach">Головний тренер:</label>
          <input
            id="teamCoach"
            type="text"
            value={coach}
            onChange={(e) => setCoach(e.target.value)}
            required
          />
        </div>

        <div className="action-buttons">
          <button type="submit" disabled={saveTeamMutation.isPending}>
            {saveTeamMutation.isPending ? 'Збереження...' : 'Зберегти'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate({ name: 'teams' })}
          >
            Скасувати
          </button>
        </div>
      </form>
    </div>
  );
};