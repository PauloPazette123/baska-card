import React from 'react';
import './Card.css';

interface CardProps {
  jogador: {
    id: number;
    nome: string;
    imagem: string;
    chute: number;
    drible: number;
    gols: number;
    raridade: string;
  };
}

const Card: React.FC<CardProps> = ({ jogador }) => {
  const getRaridadeClass = (raridade: string) => {
    switch(raridade) {
      case 'Lendário': return 'card-lendario';
      case 'Raro': return 'card-raro';
      default: return 'card-comum';
    }
  };

  return (
    <div className={`card ${getRaridadeClass(jogador.raridade)}`}>
      <div className="card-imagem">
        <img 
          src={jogador.imagem} 
          alt={jogador.nome}
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/280x200?text=Sem+Imagem';
          }}
        />
      </div>
      <div className="card-conteudo">
        <h3 className="card-nome">{jogador.nome}</h3>
        <div className="card-atributos">
          <div className="atributo">
            <span className="atributo-nome">⚽ Chute:</span>
            <span className="atributo-valor">{jogador.chute}</span>
          </div>
          <div className="atributo">
            <span className="atributo-nome">🕹️ Drible:</span>
            <span className="atributo-valor">{jogador.drible}</span>
          </div>
          <div className="atributo">
            <span className="atributo-nome">🎯 Gols:</span>
            <span className="atributo-valor">{jogador.gols}</span>
          </div>
        </div>
        <div className={`card-raridade raridade-${jogador.raridade.toLowerCase()}`}>
          {jogador.raridade}
        </div>
      </div>
    </div>
  );
};

export default Card;