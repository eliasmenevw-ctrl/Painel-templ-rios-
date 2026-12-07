import { useState } from 'react';
import { AtmosphericBackdrop } from './components/AtmosphericBackdrop';
import { BookReaderModal } from './components/BookReaderModal';
import { DiscordModal } from './components/DiscordModal';
import { Footer } from './components/Footer';
import { TemplariosCrest } from './components/TemplariosCrest';
import { SITE_CONFIG } from './config/site';
import { HomePage } from './pages/HomePage';
import { BookChronicle, ServerConfig } from './types/portal';

export default function App() {
  const [pendingDiscordServer, setPendingDiscordServer] =
    useState<ServerConfig | null>(null);
  const [activeBook, setActiveBook] = useState<BookChronicle | null>(null);

  return (
    <div className="relative flex min-h-dvh flex-col bg-[#101011] text-[#E9E1D3]">
      <AtmosphericBackdrop />

      {/* Cabeçalho minimalista conforme referência visual (sem menus ou rotas extras) */}
      <header className="sticky top-0 z-40 h-14 border-b border-[#E9E1D3]/10 bg-[#101011]/92 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <TemplariosCrest size={26} className="shrink-0" />
            <span className="font-display text-sm font-bold tracking-[0.22em] text-[#E9E1D3] whitespace-nowrap sm:text-base">
              {SITE_CONFIG.name}
            </span>
          </div>
          <span className="text-[11px] font-medium tracking-[0.18em] text-[#E9E1D3]/60 uppercase whitespace-nowrap">
            {SITE_CONFIG.headerRightLabel}
          </span>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        <HomePage
          onSelectServerWithoutUrl={(server) => setPendingDiscordServer(server)}
          onOpenBook={(book) => setActiveBook(book)}
        />
      </main>

      <Footer />

      <DiscordModal
        server={pendingDiscordServer}
        onClose={() => setPendingDiscordServer(null)}
      />

      <BookReaderModal
        book={activeBook}
        onClose={() => setActiveBook(null)}
      />
    </div>
  );
}
