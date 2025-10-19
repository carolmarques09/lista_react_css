import React, { useState } from 'react';

function BotaoDinamico() {
  const [ativo, setAtivo] = useState(false);

  const alternarEstado = () => {
    setAtivo(!ativo);
  };

  return (
    <button
      onClick={alternarEstado}
      style={{
        backgroundColor: ativo ? 'green' : 'red',
        color: 'white',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
      }}
    >
      {ativo ? 'Desativar' : 'Ativar'}
    </button>
  );
}

export default BotaoDinamico;