// Foto do perfil do cliente em tamanho maior: abre ao clicar na foto (topo da conversa e Contatos).
// A foto guardada já é a grande do WhatsApp (não a miniatura), então aumenta sem ficar borrada.
import { useState } from "react";
import Modal from "./Modal";
import Icon from "./Icon";
import { fmtNumero } from "../formato";

export default function FotoAmpliada({ contato, onClose }) {
  const url = contato.avatarUrl;
  const [falhou, setFalhou] = useState(null); // link que não abriu (link novo tenta de novo)
  const nome = contato.internalName || contato.name || "Contato";
  const numero = contato.data?.number;
  return (
    <Modal
      titulo={nome}
      subtitulo={contato.isGroup ? "Grupo do WhatsApp" : fmtNumero(numero) || numero}
      icone={contato.isGroup ? "users" : "user"}
      onClose={onClose}
      largura="min(92vw, 600px)"
    >
      <div className="foto-ampliada">
        {url && falhou !== url ? (
          <img src={url} alt={`Foto do perfil de ${nome}`} onError={() => setFalhou(url)} />
        ) : (
          <p className="foto-ampliada-aviso">
            <Icon name="image" size={22} />
            {url ? "Não deu para carregar a foto agora. Feche e tente de novo daqui a pouco." : "Este contato não tem foto no WhatsApp."}
          </p>
        )}
      </div>
    </Modal>
  );
}
