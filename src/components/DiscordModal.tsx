import React, { useEffect } from 'react';
import { MessageSquare, ShieldAlert, X } from 'lucide-react';
import { ServerConfig } from '../types/portal';

interface DiscordModalProps {
  server: ServerConfig | null;
  onClose: () => void;
}

/**
 * Aviso exibido quando o convite oficial do servidor ainda não foi preenchido em src/config/servers.ts.
 */
export const DiscordModal: React.FC<DiscordModalProps> = ({ server, onClose }) => {
  useEffect(() => {
    if (!server) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [server, onClose]);

  if (!server) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="discord-server-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md border border-[#E9E1D3]/15 bg-[#151517] p-6 text-[#E9E1D3] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#842B25]/60 bg-[#842B25]/20 text-[#E9E1D3]">
              <MessageSquare size={18} />
            </div>
            <div>
              <h2
                id="discord-server-modal-title"
                className="font-display text-2xl font-bold tracking-wide text-[#E9E1D3]"
              >
                Discord · {server.mapName}
              </h2>
              <p className="text-xs text-[#E9E1D3]/60">
                {server.modeLabel} · {server.platformLabel}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Fechar janela"
            onClick={onClose}
            className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center text-[#E9E1D3]/60 transition-colors hover:text-[#E9E1D3]"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-6 border border-[#E9E1D3]/10 bg-[#101011] p-4">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wide text-[#B8544B] uppercase">
            <ShieldAlert size={14} />
            <span>Espaço Reservado</span>
          </div>
          <p className="text-sm text-[#E9E1D3]/90">{server.discordPlaceholderNote}</p>
          <p className="mt-2 text-xs text-[#E9E1D3]/55">
            Preencha <code className="font-mono text-[#E9E1D3]">discordInviteUrl</code>{' '}
            para <strong>{server.mapName}</strong> em{' '}
            <code className="font-mono text-[#E9E1D3]">src/config/servers.ts</code> para
            abrir o convite diretamente em uma nova aba.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="min-h-[44px] w-full cursor-pointer bg-[#842B25] px-5 py-2.5 text-sm font-semibold text-[#E9E1D3] transition-colors hover:bg-[#99332C]"
        >
          Fechar
        </button>
      </div>
    </div>
  );
};
