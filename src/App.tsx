import { useState } from 'react';
import './App.css';
import Card from './components/Card';
import { deckJogadores, type Jogador } from './data/deck';

function App() {
  const [modo, setModo] = useState<'galeria' | 'duelo'>('duelo'); // Começa no duelo
  const [cartasDuelo, setCartasDuelo] = useState<Jogador[]>(() => {
    const shuffled = [...deckJogadores].sort(() => 0.5 - Math.random());
    return [shuffled[0], shuffled[1]];
  });
  const [pontosJogador1, setPontosJogador1] = useState(0);
  const [pontosJogador2, setPontosJogador2] = useState(0);
  const [mensagem, setMensagem] = useState('');

  // Calcular poder total da carta (soma de todos os atributos)
  const calcularPoderTotal = (jogador: Jogador): number => {
    return jogador.chute + jogador.drible + jogador.gols;
  };

  // Função para batalhar
  const batalhar = () => {
    const poder1 = calcularPoderTotal(cartasDuelo[0]);
    const poder2 = calcularPoderTotal(cartasDuelo[1]);

    if (poder1 > poder2) {
      setPontosJogador1(pontosJogador1 + 1);
      setMensagem(`🏆 Jogador 1 venceu! ${cartasDuelo[0].nome} é mais forte! (${poder1} pts vs ${poder2} pts)`);
    } else if (poder2 > poder1) {
      setPontosJogador2(pontosJogador2 + 1);
      setMensagem(`🏆 Jogador 2 venceu! ${cartasDuelo[1].nome} é mais forte! (${poder2} pts vs ${poder1} pts)`);
    } else {
      setMensagem(`🤝 Empate! As duas cartas têm o mesmo poder! (${poder1} pts cada)`);
    }

    // Mensagem some após 3 segundos
    setTimeout(() => setMensagem(''), 3000);
  };

  // Sortear novas cartas
  const sortearCartas = () => {
    const shuffled = [...deckJogadores].sort(() => 0.5 - Math.random());
    setCartasDuelo([shuffled[0], shuffled[1]]);
    setMensagem('');
  };

  // Resetar placar
  const resetarPlacar = () => {
    setPontosJogador1(0);
    setPontosJogador2(0);
    setMensagem('');
  };

  return (
    <div className="app">
      <header className="header">
        <h1>⚽ Super Trunfo - Futebol Stars ⚽</h1>
        
        {/* PLACAR */}
        <div className="placar">
          <div className="jogador-placar">
            <span>Jogador 1</span>
            <strong>{pontosJogador1}</strong>
          </div>
          
          <div className="vs-placar">VS</div>
          
          <div className="jogador-placar">
            <span>Jogador 2</span>
            <strong>{pontosJogador2}</strong>
          </div>
          
          <button className="btn-reset" onClick={resetarPlacar}>
            🔄 Reset
          </button>
        </div>
      </header>

      <div className="painel-acoes">
        <button 
          className={`botao ${modo === 'galeria' ? 'ativo' : ''}`}
          onClick={() => setModo('galeria')}
        >
          📚 Modo Galeria
        </button>
        <button 
          className={`botao ${modo === 'duelo' ? 'ativo' : ''}`}
          onClick={() => setModo('duelo')}
        >
          ⚔️ Modo Duelo
        </button>
        {modo === 'duelo' && (
          <button className="botao-sorteio" onClick={sortearCartas}>
            🎲 Sortear Novas Cartas
          </button>
        )}
      </div>

      {modo === 'duelo' && (
        <>
          {/* Botão Batalhar */}
          <div className="batalhar-container">
            <button className="botao-batalha" onClick={batalhar}>
              ⚔️ BATALHAR ⚔️
            </button>
          </div>

          {/* Mensagem do resultado */}
          {mensagem && (
            <div className="mensagem-batalha">
              {mensagem}
            </div>
          )}

          {/* Cartas do Duelo */}
          <main className="arena">
            <div className="duelo">
              <Card jogador={cartasDuelo[0]} />
              <div className="vs">VS</div>
              <Card jogador={cartasDuelo[1]} />
            </div>
          </main>

          {/* Poder total das cartas */}
          <div className="poder-total-container">
            <div className="poder-card">
              Poder Total: {calcularPoderTotal(cartasDuelo[0])}
            </div>
            <div className="poder-card">
              Poder Total: {calcularPoderTotal(cartasDuelo[1])}
            </div>
          </div>
        </>
      )}

      {modo === 'galeria' && (
        <main className="arena">
          <div className="galeria">
            {deckJogadores.map((jogador) => (
              <Card key={jogador.id} jogador={jogador} />
            ))}
          </div>
        </main>
      )}

      <footer className="footer">
        <p>Total de cartas: {deckJogadores.length} | Clique em BATALHAR para duelar!</p>
      </footer>
    </div>
  );
}

export default App;