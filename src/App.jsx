import { useState } from 'react'
import './index.css';
import Header from './components/Header';
import ListaNoticias from './components/ListaNoticias';

function App() {
    return (
        <div className="app">
            <Header />
            <main className="contenedor-principal">
                <ListaNoticias />
            </main>
            <footer className="footer">
                <p>📰 <strong>Bloc de Noticias</strong> — Consumiendo JSONPlaceholder API</p>
            </footer>
        </div>
    );
}

export default App
