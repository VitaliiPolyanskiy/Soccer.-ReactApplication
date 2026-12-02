import React from 'react';
import { useTeams, useDeleteTeam } from '../hooks/useTeams';
import type { ViewState } from '../types/models';

interface TeamsListProps {
  onNavigate: (view: ViewState) => void;
}

export const TeamsList: React.FC<TeamsListProps> = ({ onNavigate }) => {
  const { data: teams, isLoading, isError, error } = useTeams();
  const deleteTeamMutation = useDeleteTeam();

  const handleDelete = (id: number) => {
    if (!window.confirm('Ви впевнені, що хочете видалити цю команду?')) return;

    deleteTeamMutation.mutate(id, {
      onError: () => alert('Помилка при видаленні команди'),
    });
  };

  if (isLoading) return <p>Завантаження...</p>;
  if (isError) return <p className="error-text">Помилка: {error.message}</p>;

  return (
    <div>
      <h2>Список команд</h2>
      <button
        type="button"
        className="mb-1"
        onClick={() => onNavigate({ name: 'team-form' })}
      >
        + Додати команду
      </button>

      <table>
        <thead>
          <tr>
            <th>Назва</th>
            <th>Тренер</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {teams?.map((team) => (
            <tr key={team.id}>
              <td>{team.name}</td>
              <td>{team.coach}</td>
              <td className="action-buttons">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'team-form', id: team.id })}
                >
                  Редагувати
                </button>
                <button
                  type="button"
                  className="btn-danger"
                  disabled={deleteTeamMutation.isPending}
                  onClick={() => handleDelete(team.id)}
                >
                  Видалити
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};