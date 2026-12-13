import React, { useState } from 'react';
import { BookOpen, ChevronDown, Download, Lock } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { getActiveChronicles } from '../config/chronicles';
import { getActiveServers } from '../config/servers';
import { SITE_CONFIG } from '../config/site';
import { BookChronicle, ServerConfig } from '../types/portal';
import { ResilientImage } from '../components/ResilientImage';
import { Ps4Logo, Ps5Logo } from '../components/PlayStationLogos';
import { TemplariosHeroShield } from '../components/TemplariosCrest';

const DiscordIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
  </svg>
);

interface HomePageProps {
  onSelectServerWithoutUrl: (server: ServerConfig) => void;
  onOpenBook: (book: BookChronicle) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectServerWithoutUrl,
  onOpenBook,
}) => {
  const activeServers = getActiveServers();
  const activeChronicles = getActiveChronicles();
  const shouldReduceMotion = useReducedMotion();
  const [expandedSynopses, setExpandedSynopses] = useState<Record<string, boolean>>({});

  const toggleSynopsis = (bookId: string) => {
    setExpandedSynopses((prev) => ({
      ...prev,
      [bookId]: !prev[bookId],
    }));
  };

  return (
    <div>
      {/* 1. Banner Principal Centralizado (sem botões) */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={SITE_CONFIG.heroBannerUrl}
            alt="Cenário pós-apocalíptico do Portal Templários"
            fallbackTitle={SITE_CONFIG.name}
            priority
            className="h-full w-full object-cover object-center"
          />
          {/* Degradê escuro nas extremidades para integrar ao fundo #101011 */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#101011] via-[#101011]/45 to-[#101011]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101011]/85 via-transparent to-[#101011]/85" />
        </div>

        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:py-32">
          <TemplariosHeroShield className="mb-5 h-16 w-auto shrink-0 drop-shadow-[0_8px_20px_rgba(0,0,0,0.75)] sm:h-[72px]" />

          <h1 className="font-display text-4xl font-bold tracking-[0.2em] text-[#E9E1D3] sm:text-6xl">
            {SITE_CONFIG.name}
          </h1>

          <p className="mt-3 text-xs font-medium tracking-[0.38em] text-[#E9E1D3]/85 uppercase sm:text-sm">
            {SITE_CONFIG.slogan}
          </p>

          <p className="mt-5 text-xs tracking-[0.18em] text-[#E9E1D3]/75 uppercase sm:text-sm">
            {SITE_CONFIG.regionLabel}
          </p>

          <div className="mt-6 flex flex-col items-center">
            <span className="text-[10px] font-medium tracking-[0.34em] text-[#E9E1D3]/65 uppercase sm:text-[11px]">
              DISPONÍVEL PARA
            </span>
            <div className="mt-3 flex items-center justify-center gap-5 sm:gap-7">
              <Ps4Logo className="h-7 w-auto text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.38)] sm:h-9" />
              <span
                aria-hidden="true"
                className="h-5 w-px bg-[#842B25]/80 sm:h-6"
              />
              <Ps5Logo className="h-7 w-auto text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.38)] sm:h-9" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Servidores (Dois cartões compactos lado a lado, inclusive no celular) */}
      <section
        id="servidores-ativos"
        className="mx-auto max-w-5xl px-4 pt-4 pb-12 sm:px-6 sm:pb-16"
      >
        <div className="mb-6 flex items-center gap-4">
          <h2 className="text-xs font-medium tracking-[0.28em] text-[#E9E1D3]/80 uppercase whitespace-nowrap">
            Nossos Servidores
          </h2>
          <div className="h-px flex-1 bg-[#E9E1D3]/15" aria-hidden="true" />
        </div>

        <div
          className={`grid grid-cols-2 gap-3.5 sm:gap-6 ${
            activeServers.length > 2 ? 'lg:grid-cols-4' : 'lg:grid-cols-2'
          }`}
        >
          {activeServers.map((server) => (
            <article
              key={server.id}
              className="flex flex-col overflow-hidden rounded-sm border border-[#E9E1D3]/15 bg-[#151517]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <ResilientImage
                  src={server.bannerImage}
                  alt={`Mapa ${server.mapName}`}
                  fallbackTitle={server.mapName}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151517] via-transparent to-transparent" />
              </div>

              <div className="flex flex-1 flex-col items-center justify-between px-3 pt-2 pb-4 text-center sm:px-5 sm:pt-3 sm:pb-5">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-wide text-[#E9E1D3] sm:text-2xl">
                    {server.mapName}
                  </h3>
                  <p className="mt-1 text-xs text-[#E9E1D3]/65 sm:text-sm">
                    {server.modeLabel}
                  </p>
                </div>

                <div className="mt-4">
                  {server.discordInviteUrl ? (
                    <a
                      href={server.discordInviteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Discord do servidor ${server.mapName}`}
                      className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-sm border border-[#842B25]/80 bg-transparent px-4 py-1.5 text-xs font-medium text-[#E9E1D3] transition-colors duration-150 hover:border-[#842B25] hover:bg-[#842B25]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842B25]"
                    >
                      <DiscordIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>Discord</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectServerWithoutUrl(server)}
                      aria-label={`Discord do servidor ${server.mapName}`}
                      className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#842B25]/80 bg-transparent px-4 py-1.5 text-xs font-medium text-[#E9E1D3] transition-colors duration-150 hover:border-[#842B25] hover:bg-[#842B25]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842B25]"
                    >
                      <DiscordIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>Discord</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Crônicas Templárias (Área literária com fundo escuro em tons de madeira, couro e pergaminho) */}
      <section
        aria-labelledby="cronicas-heading"
        className="relative border-t border-[#E9E1D3]/10"
        style={{
          background:
            'radial-gradient(ellipse at 25% 30%, rgba(132, 43, 37, 0.09), transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(122, 92, 62, 0.10), transparent 55%), linear-gradient(180deg, #14110E 0%, #17120F 55%, #101011 100%)',
        }}
      >
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="mb-7">
            <div className="flex items-center gap-4">
              <h2
                id="cronicas-heading"
                className="text-xs font-medium tracking-[0.28em] text-[#E9E1D3]/85 uppercase whitespace-nowrap"
              >
                {SITE_CONFIG.chroniclesSection.title}
              </h2>
              <div className="h-px flex-1 bg-[#E9E1D3]/15" aria-hidden="true" />
            </div>
            <p className="mt-2 font-book text-sm italic text-[#E9E1D3]/65">
              {SITE_CONFIG.chroniclesSection.subtitle}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 gap-10 ${
              activeChronicles.length > 1 ? 'lg:grid-cols-2 lg:gap-10' : ''
            }`}
          >
            {activeChronicles.map((book) => {
              const isExpanded = Boolean(expandedSynopses[book.id]);

              return (
                <article
                  key={book.id}
                  className="flex h-full flex-row items-start gap-4 sm:gap-6"
                >
                  {/* Capa oficial preservando proporções originais */}
                  <div className="w-28 shrink-0 overflow-hidden rounded-sm border border-[#E9E1D3]/15 bg-[#101011] shadow-2xl sm:w-40">
                    <ResilientImage
                      src={book.coverImage}
                      alt={`Capa oficial do livro ${book.title ?? book.mapName}`}
                      fallbackTitle={book.title ?? book.mapName}
                      className="block h-auto w-full object-contain"
                    />
                  </div>

                  {/* Dados literários do livro */}
                  <div className="flex h-full min-w-0 flex-1 flex-col">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B8544B] uppercase sm:text-xs">
                        Território: {book.mapName}
                      </p>

                      <h3 className="mt-1.5 font-display text-2xl font-bold tracking-wide text-[#E9E1D3] sm:text-3xl">
                        {book.title}
                      </h3>

                      {book.subtitle && (
                        <p className="mt-1.5 font-book text-sm leading-relaxed italic text-[#E9E1D3]/85 sm:text-base">
                          {book.subtitle}
                        </p>
                      )}

                      {book.quoteLines.length > 0 && (
                        <blockquote className="mt-1.5 font-book text-sm leading-relaxed italic text-[#E9E1D3]/85 sm:text-base">
                          {book.quoteLines.map((line, index) => (
                            <span key={index} className="block">
                              {line}
                            </span>
                          ))}
                        </blockquote>
                      )}

                      {book.synopsisParagraphs && book.synopsisParagraphs.length > 0 && (
                        <div className="mt-3">
                          <div className="relative">
                            <motion.div
                              initial={false}
                              animate={{ height: isExpanded ? 'auto' : '4.875em' }}
                              transition={{
                                duration: shouldReduceMotion ? 0 : 0.34,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden text-xs leading-[1.625] text-[#E9E1D3]/75 sm:text-sm sm:leading-[1.625]"
                            >
                              <div className="space-y-2">
                                {book.synopsisParagraphs.map((paragraph, index) => (
                                  <p key={index}>{paragraph}</p>
                                ))}
                              </div>
                            </motion.div>

                            <div
                              aria-hidden="true"
                              className={`pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#16120F] via-[#16120F]/80 to-transparent transition-opacity duration-300 ${
                                isExpanded ? 'opacity-0' : 'opacity-100'
                              }`}
                            />
                          </div>

                          <div className="mt-1 flex justify-center">
                            <button
                              type="button"
                              onClick={() => toggleSynopsis(book.id)}
                              aria-expanded={isExpanded}
                              aria-label={
                                isExpanded
                                  ? `Recolher sinopse de ${book.title ?? book.mapName}`
                                  : `Expandir sinopse de ${book.title ?? book.mapName}`
                              }
                              className="inline-flex h-7 w-10 cursor-pointer items-center justify-center rounded-sm text-[#E9E1D3]/55 transition-colors duration-200 hover:text-[#E9E1D3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842B25]"
                            >
                              <ChevronDown
                                size={15}
                                className={`transition-transform duration-300 ease-out ${
                                  isExpanded ? 'rotate-180 text-[#B8544B]' : ''
                                }`}
                              />
                            </button>
                          </div>
                        </div>
                      )}

                      {book.author && (
                        <p className="mt-2.5 text-xs tracking-wide text-[#E9E1D3]/60 sm:text-sm">
                          {book.author}
                          {book.year ? ` · ${book.year}` : ''}
                        </p>
                      )}
                    </div>

                    <div className="mt-auto pt-5">
                      <div className="grid grid-cols-2 gap-2 sm:inline-grid sm:min-w-[248px] sm:gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenBook(book)}
                          className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-[#842B25] bg-[#842B25] px-3 py-2 text-xs font-semibold tracking-wider text-[#E9E1D3] transition-colors duration-150 hover:bg-[#99332C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9E1D3] sm:gap-2 sm:px-4 sm:text-sm"
                        >
                          <BookOpen size={15} className="shrink-0" />
                          <span>Ler</span>
                        </button>

                        {book.pdfPath && (
                          <a
                            href={book.pdfPath}
                            download={book.pdfDownloadName ?? undefined}
                            aria-label={`Baixar ${book.title ?? book.mapName} em PDF`}
                            className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-sm border border-[#842B25] bg-[#101011] px-3 py-2 text-xs font-semibold tracking-wider text-[#E9E1D3] transition-colors duration-150 hover:bg-[#842B25]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9E1D3] sm:gap-2 sm:px-4 sm:text-sm"
                          >
                            <Download size={15} className="shrink-0" />
                            <span>Baixar</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 border-t border-[#E9E1D3]/10 pt-4 text-center sm:text-right">
            <a
              href="/kindle/"
              className="inline-block text-xs tracking-wide text-[#E9E1D3]/50 underline decoration-[#E9E1D3]/25 underline-offset-4 transition-colors duration-150 hover:text-[#E9E1D3]/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842B25]"
            >
              Versão leve para Kindle
            </a>
          </div>
        </div>
      </section>

      {/* Acesso discreto à Central de Ferramentas ADM */}
      <div className="border-t border-[#E9E1D3]/10 bg-[#101011]">
        <div className="mx-auto flex max-w-5xl justify-center px-4 py-5 sm:px-6">
          <a
            href="/ferramentas/"
            className="inline-flex min-h-[36px] items-center gap-2 rounded-sm border border-[#842B25]/70 bg-[#151517] px-4 py-1.5 text-xs font-medium tracking-wider text-[#E9E1D3]/85 transition-colors duration-150 hover:border-[#842B25] hover:bg-[#842B25]/20 hover:text-[#E9E1D3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#842B25]"
          >
            <Lock size={13} className="shrink-0 text-[#B8544B]" aria-hidden="true" />
            <span>Ferramentas ADM</span>
          </a>
        </div>
      </div>
    </div>
  );
};
