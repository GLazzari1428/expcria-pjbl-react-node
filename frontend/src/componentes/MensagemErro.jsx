import { useEffect, useState } from 'react';

function MensagemErro({ mensagem, tipo }) {
  const [visivel, setVisivel] = useState(true);

  useEffect(() => {
    setVisivel(true);
    const timer = setTimeout(() => setVisivel(false), 4000);
    return () => clearTimeout(timer);
  }, [mensagem]);

  if (!mensagem || !visivel) return null;

  return (
    <div className={`mensagem mensagem-${tipo || 'erro'}`}>
      {mensagem}
    </div>
  );
}

export default MensagemErro;
