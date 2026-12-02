import React from 'react';
import { usePlayers, useDeletePlayer } from '../hooks/usePlayers';
import type { ViewState } from '../types/models';

interface PlayersListProps {
  onNavigate: (view: ViewState) => void;
}

export const PlayersList: React.FC<PlayersListProps> = ({ onNavigate }) => {
  const { data: players, isLoading, isError, error } = usePlayers();
  const deletePlayerMutation = useDeletePlayer();

  const handleDelete = (id: number) => {
    if (!window.confirm('Ви впевнені, що хочете видалити цього гравця?')) return;

    deletePlayerMutation.mutate(id, {
      onError: () => alert('Помилка при видаленні гравця'),
    });
  };

  if (isLoading) return <p>Завантаження...</p>;
  if (isError) return <p className="error-text">Помилка: {error.message}</p>;

  return (
    <div>
      <h2>Список гравців</h2>
      <button
        type="button"
        className="mb-1"
        onClick={() => onNavigate({ name: 'player-form' })}
      >
        + Додати гравця
      </button>

      <table>
        <thead>
          <tr>
            <th>Ім'я</th>
            <th>Рік</th>
            <th>Позиція</th>
            <th>Команда</th>
            <th>Дії</th>
          </tr>
        </thead>
        <tbody>
          {players?.map((player) => (
            <tr key={player.id}>
              <td>{player.name}</td>
              <td>{player.birthYear}</td>
              <td>{player.position}</td>
              <td>{player.team || '-'}</td>
              <td className="action-buttons">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'player-form', id: player.id })
                  }
                >
                  Редагувати
                </button>
                <button
                  type="button"
                  className="btn-danger"
                  disabled={deletePlayerMutation.isPending}
                  onClick={() => handleDelete(player.id)}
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