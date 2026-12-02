import React from 'react';
import type { ViewState } from '../types/models';

interface LayoutProps {
  onNavigate: (view: ViewState) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ onNavigate, children }) => {
  return (
    <>
      <header>
        <h1>Футбольна ліга</h1>
      </header>

      <nav>
        <button type="button" onClick={() => onNavigate({ name: 'teams' })}>
          Команди
        </button>
        <button type="button" onClick={() => onNavigate({ name: 'players' })}>
          Гравці
        </button>
      </nav>

      <main>{children}</main>
    </>
  );
};