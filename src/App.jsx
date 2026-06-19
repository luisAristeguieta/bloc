import { useState } from 'react'
import './App.css'
import Header from './components/Header';
import ListaNoticias from './components/ListaNoticias';

function App() {
    return (
        <div>
            <Header />
            <main>
                <ListaNoticias />
            </main>
            <footer>
                <p>📰 Bloc de Noticias - Consumiendo JSONPlaceholder API</p>
            </footer>
        </div>
    );
}

export default App
