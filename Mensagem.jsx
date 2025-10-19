import React, { useState } from 'react';
import './Mensagem.css';

function Mensagem() {
    const [online, setOnline] = useState(false);

    const alterarEstado = () => {
        setBooleano(!online);
    };

    return (
        <p
        className={online ? 'ativo' : 'inativo'}
        onClick={alterarEstado}
        >
            Usuário online
        </p>
    );
}

export default Mensagem;