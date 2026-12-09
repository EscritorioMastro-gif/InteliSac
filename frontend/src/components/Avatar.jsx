// Avatar: foto do perfil do WhatsApp quando houver; senão iniciais com cor estável por nome
// (tons que combinam com o verde petróleo). Grupos sem foto mostram o ícone de pessoas.
// Com onAmpliar, a foto vira um botão que abre a versão grande (as iniciais não abrem nada).
import { useState } from "react";
import Icon from "./Icon";

const CORES = ["#0F5E66", "#2A7F62", "#3C6E91", "#7A5C99", "#B5654A", "#8A7A2E", "#4F6D7A", "#9C4F6B"];

function iniciais(nome) {
  const partes = (nome || "?").trim().split(/\s+/).filter(Boolean);
  if (!partes.length) return "?";
  const a = partes[0][0] || "";
  const b = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return (a + b).toUpperCase() || "?";
}

export default function Avatar({ nome, size = 40, url, grupo = false, onAmpliar }) {
  // Guarda o link que não abriu: link novo tenta a foto de novo. (Zerar o erro num efeito falhava
  // quando a foto quebrava antes de o efeito rodar: ficava a imagem quebrada no lugar das iniciais.)
  const [falhou, setFalhou] = useState(null);
  let h = 0;
  for (const ch of nome || "") h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const cor = CORES[h % CORES.length];
  if (url && falhou !== url) {
    const foto = <img className="avatar avatar-img" src={url} alt="" width={size} height={size} style={{ width: size, height: size }} onError={() => setFalhou(url)} />;
    if (!onAmpliar) return foto;
    return (
      <button type="button" className="avatar-btn" onClick={() => onAmpliar()} title="Ver a foto maior" aria-label={`Ver a foto de ${nome || "contato"} maior`}>
        {foto}
      </button>
    );
  }
  return (
    <div className="avatar" style={{ width: size, height: size, background: cor, fontSize: size * 0.38 }} aria-hidden="true">
      {grupo ? <Icon name="users" size={size * 0.5} /> : iniciais(nome)}
    </div>
  );
}
