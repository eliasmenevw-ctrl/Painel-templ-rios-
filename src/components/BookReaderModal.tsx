import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  List,
  Minus,
  Moon,
  Plus,
  ScrollText,
  Sun,
  X,
} from 'lucide-react';
import { BookBlock, BookChronicle, BookJsonDocument, BookSection } from '../types/portal';
import { ResilientImage } from './ResilientImage';

interface BookReaderModalProps {
  book: BookChronicle | null;
  onClose: () => void;
}

type ReaderTheme = 'pergaminho' | 'claro' | 'escuro';

interface SavedReadingState {
  bookmarkSectionIndex: number;
  bookmarkScrollTop: number;
  fontSize: number;
  theme: ReaderTheme;
}

const DEFAULT_FONT_SIZE = 18;
const MIN_FONT_SIZE = 15;
const MAX_FONT_SIZE = 24;

const THEME_STYLES: Record<
  ReaderTheme,
  {
    shell: string;
    paperStyle?: React.CSSProperties;
    toolbar: string;
    text: string;
    muted: string;
    accentText: string;
    border: string;
    panel: string;
    btnActive: string;
    btnGhostHover: string;
  }
> = {
  pergaminho: {
    shell: 'bg-[#EDE2CD] text-[#2A2017]',
    paperStyle: {
      backgroundImage:
        'radial-gradient(ellipse at 50% 35%, rgba(255, 250, 240, 0.42) 0%, rgba(196, 173, 134, 0.14) 72%, rgba(138, 108, 69, 0.18) 100%)',
    },
    toolbar: 'bg-[#E4D5BA]/95 border-[#2A2017]/15 text-[#2A2017]',
    text: 'text-[#2A2017]/95',
    muted: 'text-[#2A2017]/65',
    accentText: 'text-[#842B25]',
    border: 'border-[#2A2017]/18',
    panel: 'bg-[#DFCEAE]',
    btnActive: 'bg-[#842B25] text-[#F5EFE6] border-[#842B25]',
    btnGhostHover: 'hover:bg-[#2A2017]/5 hover:border-[#842B25]/60',
  },
  claro: {
    shell: 'bg-[#F8F6F1] text-[#1C1917]',
    toolbar: 'bg-[#F1EEE7]/95 border-[#1C1917]/12 text-[#1C1917]',
    text: 'text-[#1C1917]/90',
    muted: 'text-[#1C1917]/60',
    accentText: 'text-[#842B25]',
    border: 'border-[#1C1917]/15',
    panel: 'bg-[#EAE6DC]',
    btnActive: 'bg-[#842B25] text-[#F8F6F1] border-[#842B25]',
    btnGhostHover: 'hover:bg-[#1C1917]/5 hover:border-[#842B25]/60',
  },
  escuro: {
    shell: 'bg-[#101011] text-[#E9E1D3]',
    paperStyle: {
      backgroundImage:
        'radial-gradient(ellipse at 50% 25%, rgba(132, 43, 37, 0.05) 0%, transparent 70%)',
    },
    toolbar: 'bg-[#151517]/95 border-[#E9E1D3]/14 text-[#E9E1D3]',
    text: 'text-[#E9E1D3]/90',
    muted: 'text-[#E9E1D3]/60',
    accentText: 'text-[#B8544B]',
    border: 'border-[#E9E1D3]/16',
    panel: 'bg-[#1A191B]',
    btnActive: 'bg-[#842B25] text-[#E9E1D3] border-[#842B25]',
    btnGhostHover: 'hover:bg-[#E9E1D3]/5 hover:border-[#842B25]',
  },
};

function buildSectionsFromDocument(doc: BookJsonDocument): BookSection[] {
  const coverSection: BookSection = {
    id: 'capa',
    kind: 'cover',
    title: 'Capa Original',
    blocks: [],
  };

  const contentSections: BookSection[] = (doc.sections ?? []).map((sec) => ({
    id: sec.id,
    kind: 'content',
    title: sec.title,
    blocks: Array.isArray(sec.blocks) ? sec.blocks : [],
  }));

  return [coverSection, ...contentSections];
}

export const BookReaderModal: React.FC<BookReaderModalProps> = ({
  book,
  onClose,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const storageKey = book ? `portal_templarios_reader_${book.id}` : '';
  const scrollRef = useRef<HTMLDivElement>(null);
  const pendingScrollRestoreRef = useRef<number | null>(null);
  const scrollSaveTimerRef = useRef<number | null>(null);

  const [sections, setSections] = useState<BookSection[]>([
    { id: 'capa', kind: 'cover', title: 'Capa Original', blocks: [] },
  ]);
  const [jsonStatus, setJsonStatus] = useState<'loading' | 'ready' | 'missing'>('loading');
  const [tocOpen, setTocOpen] = useState(false);

  const [sectionIndex, setSectionIndex] = useState(0);
  const [savedBookmark, setSavedBookmark] = useState<{
    sectionIndex: number;
    scrollTop: number;
  } | null>(null);
  const [fontSize, setFontSize] = useState(DEFAULT_FONT_SIZE);
  const [theme, setTheme] = useState<ReaderTheme>('pergaminho');
  const [scrollRatio, setScrollRatio] = useState(0);

  // Carrega preferências e última posição salva no dispositivo (abre sempre na capa original)
  useEffect(() => {
    if (!book || !storageKey) return;
    setSectionIndex(0);
    setScrollRatio(0);
    setTocOpen(false);
    pendingScrollRestoreRef.current = null;

    try {
      const savedRaw = localStorage.getItem(storageKey);
      if (savedRaw) {
        const parsed = JSON.parse(savedRaw) as Partial<SavedReadingState>;
        if (
          typeof parsed.fontSize === 'number' &&
          parsed.fontSize >= MIN_FONT_SIZE &&
          parsed.fontSize <= MAX_FONT_SIZE
        ) {
          setFontSize(parsed.fontSize);
        } else {
          setFontSize(DEFAULT_FONT_SIZE);
        }

        if (
          parsed.theme === 'pergaminho' ||
          parsed.theme === 'claro' ||
          parsed.theme === 'escuro'
        ) {
          setTheme(parsed.theme);
        } else {
          setTheme('pergaminho');
        }

        if (typeof parsed.bookmarkSectionIndex === 'number' && parsed.bookmarkSectionIndex > 0) {
          setSavedBookmark({
            sectionIndex: parsed.bookmarkSectionIndex,
            scrollTop: typeof parsed.bookmarkScrollTop === 'number' ? parsed.bookmarkScrollTop : 0,
          });
        } else {
          setSavedBookmark(null);
        }
      } else {
        setTheme('pergaminho');
        setFontSize(DEFAULT_FONT_SIZE);
        setSavedBookmark(null);
      }
    } catch {
      setTheme('pergaminho');
      setFontSize(DEFAULT_FONT_SIZE);
      setSavedBookmark(null);
    }
  }, [book, storageKey]);

  // Carrega o JSON completo do livro exatamente como enviado, sem modificações
  useEffect(() => {
    if (!book) return;
    let cancelled = false;

    const loadBookFile = async () => {
      if (!book.jsonPath) {
        setJsonStatus('missing');
        return;
      }
      setJsonStatus('loading');
      try {
        const response = await fetch(book.jsonPath, { cache: 'no-store' });
        if (!response.ok) throw new Error('Falha ao carregar livro');
        const text = await response.text();
        if (text.trim().startsWith('<')) throw new Error('Resposta HTML inesperada');
        const parsedJson = JSON.parse(text) as BookJsonDocument;
        if (!cancelled) {
          setSections(buildSectionsFromDocument(parsedJson));
          setJsonStatus('ready');
        }
      } catch {
        if (!cancelled) {
          setSections([{ id: 'capa', kind: 'cover', title: 'Capa Original', blocks: [] }]);
          setJsonStatus('missing');
        }
      }
    };

    void loadBookFile();
    return () => {
      cancelled = true;
    };
  }, [book]);

  const persistState = useCallback(
    (
      nextBookmarkIndex: number,
      nextBookmarkScroll: number,
      nextFont: number,
      nextTheme: ReaderTheme
    ) => {
      if (!storageKey) return;
      try {
        const payload: SavedReadingState = {
          bookmarkSectionIndex: nextBookmarkIndex,
          bookmarkScrollTop: nextBookmarkScroll,
          fontSize: nextFont,
          theme: nextTheme,
        };
        localStorage.setItem(storageKey, JSON.stringify(payload));
      } catch {
        // Ignora caso o navegador bloqueie armazenamento local
      }
    },
    [storageKey]
  );

  // Restaura posição de rolagem quando solicitado via "Continuar de onde parou"
  useEffect(() => {
    if (jsonStatus !== 'ready' || pendingScrollRestoreRef.current === null) return;
    const targetTop = pendingScrollRestoreRef.current;
    pendingScrollRestoreRef.current = null;

    const frame = requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (!el) return;
      el.scrollTop = targetTop;
      const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
      setScrollRatio(Math.min(1, Math.max(0, el.scrollTop / maxScroll)));
    });

    return () => cancelAnimationFrame(frame);
  }, [sectionIndex, jsonStatus]);

  const goToSection = useCallback(
    (index: number, restoreScrollTop = 0) => {
      if (scrollSaveTimerRef.current !== null) {
        window.clearTimeout(scrollSaveTimerRef.current);
        scrollSaveTimerRef.current = null;
      }
      const clamped = Math.max(0, Math.min(sections.length - 1, index));
      pendingScrollRestoreRef.current = restoreScrollTop > 0 ? restoreScrollTop : null;
      setSectionIndex(clamped);
      setScrollRatio(0);
      setTocOpen(false);

      if (scrollRef.current && restoreScrollTop === 0) {
        scrollRef.current.scrollTop = 0;
      }

      if (clamped > 0) {
        setSavedBookmark({ sectionIndex: clamped, scrollTop: restoreScrollTop });
        persistState(clamped, restoreScrollTop, fontSize, theme);
      }
    },
    [sections.length, fontSize, theme, persistState]
  );

  const handleContinueReading = () => {
    if (!savedBookmark || savedBookmark.sectionIndex <= 0) {
      goToSection(1, 0);
      return;
    }
    const targetIdx = Math.min(savedBookmark.sectionIndex, sections.length - 1);
    goToSection(targetIdx, savedBookmark.scrollTop);
  };

  const flushScrollBookmark = useCallback(() => {
    if (scrollSaveTimerRef.current !== null) {
      window.clearTimeout(scrollSaveTimerRef.current);
      scrollSaveTimerRef.current = null;
    }
    if (sectionIndex > 0 && scrollRef.current) {
      const currentTop = scrollRef.current.scrollTop;
      setSavedBookmark({ sectionIndex, scrollTop: currentTop });
      persistState(sectionIndex, currentTop, fontSize, theme);
    }
  }, [sectionIndex, fontSize, theme, persistState]);

  const handleCloseReader = useCallback(() => {
    flushScrollBookmark();
    onClose();
  }, [flushScrollBookmark, onClose]);

  // Trava rolagem do fundo e registra atalhos de teclado (Escape, setas) e pagehide
  useEffect(() => {
    if (!book) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (tocOpen) setTocOpen(false);
        else handleCloseReader();
      } else if (!tocOpen && event.key === 'ArrowRight' && sectionIndex < sections.length - 1) {
        goToSection(sectionIndex + 1);
      } else if (!tocOpen && event.key === 'ArrowLeft' && sectionIndex > 0) {
        goToSection(sectionIndex - 1);
      }
    };
    const handlePageHide = () => {
      flushScrollBookmark();
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pagehide', handlePageHide);
    return () => {
      flushScrollBookmark();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [book, tocOpen, sectionIndex, sections.length, goToSection, handleCloseReader, flushScrollBookmark]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
    const ratio = Math.min(1, Math.max(0, el.scrollTop / maxScroll));
    setScrollRatio((prev) => (Math.abs(prev - ratio) >= 0.005 || ratio === 0 || ratio === 1 ? ratio : prev));

    if (sectionIndex > 0) {
      const currentTop = el.scrollTop;
      if (scrollSaveTimerRef.current !== null) {
        window.clearTimeout(scrollSaveTimerRef.current);
      }
      scrollSaveTimerRef.current = window.setTimeout(() => {
        scrollSaveTimerRef.current = null;
        setSavedBookmark({ sectionIndex, scrollTop: currentTop });
        persistState(sectionIndex, currentTop, fontSize, theme);
      }, 220);
    }
  };

  const changeFontSize = (delta: number) => {
    const next = Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, fontSize + delta));
    setFontSize(next);
    const bIdx = sectionIndex > 0 ? sectionIndex : (savedBookmark?.sectionIndex ?? 0);
    const bScroll =
      sectionIndex > 0 ? (scrollRef.current?.scrollTop ?? 0) : (savedBookmark?.scrollTop ?? 0);
    persistState(bIdx, bScroll, next, theme);
  };

  const changeTheme = (nextTheme: ReaderTheme) => {
    setTheme(nextTheme);
    const bIdx = sectionIndex > 0 ? sectionIndex : (savedBookmark?.sectionIndex ?? 0);
    const bScroll =
      sectionIndex > 0 ? (scrollRef.current?.scrollTop ?? 0) : (savedBookmark?.scrollTop ?? 0);
    persistState(bIdx, bScroll, fontSize, nextTheme);
  };

  const safeIndex = Math.min(sectionIndex, sections.length - 1);
  const currentSection = sections[safeIndex] ?? sections[0];

  const savedSectionTitle = useMemo(() => {
    if (!savedBookmark || savedBookmark.sectionIndex <= 0) return null;
    const sec = sections[Math.min(savedBookmark.sectionIndex, sections.length - 1)];
    return sec?.title ?? null;
  }, [savedBookmark, sections]);

  const totalProgressPercent = useMemo(() => {
    if (sections.length <= 1 || safeIndex === 0) return 0;
    const totalContent = sections.length - 1;
    const contentPos = safeIndex - 1;
    const raw = ((contentPos + scrollRatio) / totalContent) * 100;
    return Math.round(Math.min(100, Math.max(1, raw)));
  }, [safeIndex, sections.length, scrollRatio]);

  if (!book) return null;

  const t = THEME_STYLES[theme];
  const isFrontMatter = currentSection.id === 'title' || currentSection.id === 'ded';

  const renderBlock = (block: BookBlock, idx: number) => {
    const trimmed = block.text.trim();

    if (block.type === 'h1') {
      return (
        <h3
          key={idx}
          className={`font-display text-2xl font-bold tracking-wide sm:text-4xl ${
            isFrontMatter ? 'text-center' : ''
          }`}
        >
          {block.text}
        </h3>
      );
    }

    if (block.type === 'h2') {
      return (
        <p
          key={idx}
          className={`mt-2 mb-8 font-book text-lg italic sm:text-xl ${t.accentText} ${
            isFrontMatter ? 'text-center' : ''
          }`}
        >
          {block.text}
        </p>
      );
    }

    if (trimmed === '') {
      return (
        <div
          key={idx}
          aria-hidden="true"
          className={`py-3 text-center text-sm select-none ${t.accentText} opacity-65`}
        >
          ✠
        </div>
      );
    }

    if (trimmed === '✠') {
      return (
        <div
          key={idx}
          aria-hidden="true"
          className={`py-2 text-center text-xl select-none ${t.accentText}`}
        >
          ✠
        </div>
      );
    }

    return (
      <p
        key={idx}
        className={`whitespace-pre-line font-book leading-[1.9] ${t.text} ${
          isFrontMatter ? 'text-center' : ''
        }`}
        style={{ fontSize: `${fontSize}px` }}
      >
        {block.text}
      </p>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-xs sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="digital-reader-title"
      onClick={handleCloseReader}
    >
      <div
        className={`relative flex h-dvh w-full max-w-4xl flex-col overflow-hidden shadow-2xl sm:h-[93dvh] sm:rounded-sm sm:border ${t.shell} ${t.border}`}
        style={t.paperStyle}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barra superior do Leitor Digital */}
        <header className={`relative z-30 border-b px-3 py-2.5 sm:px-5 ${t.toolbar}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  flushScrollBookmark();
                  setTocOpen((prev) => !prev);
                }}
                aria-expanded={tocOpen}
                aria-label="Abrir sumário interativo"
                className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tocOpen ? t.btnActive : `${t.border} ${t.btnGhostHover}`
                }`}
              >
                <List size={15} />
                <span>Sumário</span>
              </button>

              <div className="min-w-0 pl-1">
                <h2
                  id="digital-reader-title"
                  className="truncate font-display text-sm font-bold sm:text-base"
                >
                  {book.title}
                </h2>
                <p className={`truncate text-[11px] ${t.muted}`}>
                  {currentSection.title}
                  {safeIndex > 0 ? ` · ${totalProgressPercent}%` : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Controle de tamanho da fonte */}
              <div className={`flex items-center rounded-sm border ${t.border}`}>
                <button
                  type="button"
                  onClick={() => changeFontSize(-1)}
                  disabled={fontSize <= MIN_FONT_SIZE}
                  aria-label="Diminuir tamanho da letra"
                  title="Diminuir fonte"
                  className="flex min-h-[36px] min-w-[34px] cursor-pointer items-center justify-center transition-colors hover:text-[#842B25] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Minus size={14} />
                </button>
                <span className="px-1.5 text-[11px] font-medium tabular-nums">
                  {fontSize}
                </span>
                <button
                  type="button"
                  onClick={() => changeFontSize(1)}
                  disabled={fontSize >= MAX_FONT_SIZE}
                  aria-label="Aumentar tamanho da letra"
                  title="Aumentar fonte"
                  className="flex min-h-[36px] min-w-[34px] cursor-pointer items-center justify-center transition-colors hover:text-[#842B25] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Modos: Claro, Pergaminho e Escuro */}
              <div className={`flex items-center rounded-sm border p-0.5 ${t.border}`}>
                <button
                  type="button"
                  onClick={() => changeTheme('claro')}
                  aria-label="Modo claro"
                  title="Modo claro"
                  className={`flex min-h-[32px] min-w-[32px] cursor-pointer items-center justify-center rounded-xs transition-colors ${
                    theme === 'claro' ? t.btnActive : ''
                  }`}
                >
                  <Sun size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => changeTheme('pergaminho')}
                  aria-label="Modo pergaminho"
                  title="Modo pergaminho"
                  className={`flex min-h-[32px] min-w-[32px] cursor-pointer items-center justify-center rounded-xs transition-colors ${
                    theme === 'pergaminho' ? t.btnActive : ''
                  }`}
                >
                  <ScrollText size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => changeTheme('escuro')}
                  aria-label="Modo escuro"
                  title="Modo escuro"
                  className={`flex min-h-[32px] min-w-[32px] cursor-pointer items-center justify-center rounded-xs transition-colors ${
                    theme === 'escuro' ? t.btnActive : ''
                  }`}
                >
                  <Moon size={14} />
                </button>
              </div>

              {/* Botão discreto para fechar o livro */}
              <button
                type="button"
                onClick={handleCloseReader}
                aria-label="Fechar livro"
                title="Fechar livro"
                className={`flex min-h-[38px] min-w-[38px] cursor-pointer items-center justify-center rounded-sm border transition-colors ${t.border} ${t.btnGhostHover}`}
              >
                <X size={17} />
              </button>
            </div>
          </div>

          {/* Barra discreta de progresso da leitura */}
          <div className={`mt-2.5 h-[3px] w-full overflow-hidden rounded-full ${t.panel}`}>
            <div
              className="h-full bg-[#842B25] transition-all duration-200"
              style={{ width: `${totalProgressPercent}%` }}
            />
          </div>
        </header>

        <div className="relative flex flex-1 flex-col overflow-hidden">
          {/* Sumário Interativo */}
          {tocOpen && (
            <nav
              aria-label="Sumário do livro"
              className={`absolute inset-0 z-20 overflow-y-auto p-5 sm:p-8 ${t.shell}`}
              style={t.paperStyle}
            >
            <div className="mx-auto max-w-xl">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-wide">
                    Sumário
                  </h3>
                  <p className={`text-xs ${t.muted}`}>
                    {book.title} · {book.author}
                  </p>
                </div>

                {savedSectionTitle && (
                  <button
                    type="button"
                    onClick={handleContinueReading}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-sm bg-[#842B25] px-3 py-1.5 text-xs font-semibold text-[#F5EFE6] transition-colors hover:bg-[#99332C]"
                  >
                    <Bookmark size={13} />
                    <span>Continuar de onde parou</span>
                  </button>
                )}
              </div>

              <ul className={`divide-y border-y ${t.border}`}>
                {sections.map((sec, idx) => {
                  const isCurrent = idx === safeIndex;
                  const isBookmarked =
                    savedBookmark !== null && idx === savedBookmark.sectionIndex;
                  return (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => goToSection(idx)}
                        className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-3 py-3 text-left transition-colors ${
                          isCurrent
                            ? 'bg-[#842B25]/18 font-semibold'
                            : 'hover:bg-[#842B25]/10'
                        }`}
                      >
                        <span className="font-book text-sm sm:text-base">
                          {sec.title}
                        </span>
                        {isBookmarked && (
                          <span
                            className={`inline-flex shrink-0 items-center gap-1 text-[11px] font-medium ${t.accentText}`}
                          >
                            <Bookmark size={12} />
                            <span>Marcado</span>
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>
        )}

          {/* Área principal de leitura com transições suaves */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto px-6 py-8 sm:px-12 sm:py-12"
          >
          <div className="mx-auto max-w-[65ch]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSection.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: 'easeOut' }}
              >
                {currentSection.kind === 'cover' ? (
                  <div className="flex flex-col items-center py-2 text-center">
                    <div className="w-52 overflow-hidden rounded-sm border border-[#2A2017]/20 bg-[#101011] shadow-2xl sm:w-68">
                      <ResilientImage
                        src={book.coverImage}
                        alt={`Capa original de ${book.title ?? book.mapName}`}
                        fallbackTitle={book.title ?? book.mapName}
                        className="block h-auto w-full object-contain"
                      />
                    </div>

                    <p
                      className={`mt-6 text-xs font-semibold tracking-[0.25em] uppercase ${t.accentText}`}
                    >
                      Território: {book.mapName}
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
                      {book.title}
                    </h3>
                    {book.subtitle && (
                      <p className="mt-2 font-book text-sm italic sm:text-base">
                        {book.subtitle}
                      </p>
                    )}
                    {book.author && (
                      <p className={`mt-1.5 text-sm ${t.muted}`}>
                        {book.author}
                        {book.year ? ` · ${book.year}` : ''}
                      </p>
                    )}

                    {book.quoteLines.length > 0 && (
                      <blockquote className="mt-4 font-book text-sm italic">
                        {book.quoteLines.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </blockquote>
                    )}

                    <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
                      {savedSectionTitle && (
                        <button
                          type="button"
                          onClick={handleContinueReading}
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm bg-[#842B25] px-6 py-2.5 text-sm font-semibold text-[#F5EFE6] transition-colors hover:bg-[#99332C]"
                        >
                          <Bookmark size={16} />
                          <span>Continuar de onde parou</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => goToSection(1)}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm px-6 py-2.5 text-sm font-semibold transition-colors ${
                          savedSectionTitle
                            ? `border ${t.border} ${t.btnGhostHover}`
                            : 'bg-[#842B25] text-[#F5EFE6] hover:bg-[#99332C]'
                        }`}
                      >
                        <BookOpen size={16} />
                        <span>{savedSectionTitle ? 'Ler do início' : 'Iniciar leitura'}</span>
                      </button>
                    </div>

                    {savedSectionTitle && (
                      <p className={`mt-3 text-xs ${t.muted}`}>
                        Última posição salva: {savedSectionTitle}
                      </p>
                    )}
                  </div>
                ) : (
                  <article className={isFrontMatter ? 'py-8 sm:py-14' : 'pb-6'}>
                    {!isFrontMatter && (
                      <div className="mb-6 flex items-center gap-3">
                        <span
                          className={`text-[11px] font-semibold tracking-[0.22em] uppercase ${t.accentText}`}
                        >
                          {book.title}
                        </span>
                        <span className={`h-px flex-1 ${t.border} border-t`} />
                      </div>
                    )}

                    {jsonStatus === 'loading' ? (
                      <p className={`font-book text-base ${t.muted}`}>
                        Carregando texto integral...
                      </p>
                    ) : currentSection.blocks.length > 0 ? (
                      <div className="space-y-5">
                        {currentSection.blocks.map((block, idx) =>
                          renderBlock(block, idx)
                        )}
                      </div>
                    ) : (
                      <div className={`rounded-sm border p-5 ${t.panel} ${t.border}`}>
                        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#842B25] uppercase">
                          <AlertTriangle size={15} />
                          <span>Conteúdo indisponível</span>
                        </div>
                        <p className={`text-sm leading-relaxed ${t.text}`}>
                          Não foi possível carregar o arquivo do livro neste momento.
                        </p>
                      </div>
                    )}

                    {!isFrontMatter && currentSection.blocks.length > 0 && (
                      <div
                        aria-hidden="true"
                        className={`mt-12 flex items-center justify-center gap-4 text-xs select-none ${t.accentText} opacity-70`}
                      >
                        <span className={`h-px w-12 border-t ${t.border}`} />
                        <span>✠</span>
                        <span className={`h-px w-12 border-t ${t.border}`} />
                      </div>
                    )}
                  </article>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        </div>

        {/* Navegação entre capítulos no rodapé do leitor */}
        <footer
          className={`flex items-center justify-between gap-3 border-t px-4 py-3 sm:px-6 ${t.toolbar}`}
        >
          <button
            type="button"
            disabled={safeIndex === 0}
            onClick={() => goToSection(safeIndex - 1)}
            className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${t.border} ${t.btnGhostHover}`}
          >
            <ChevronLeft size={15} />
            <span>Anterior</span>
          </button>

          <span className={`text-xs tabular-nums ${t.muted}`}>
            {safeIndex + 1} / {sections.length}
          </span>

          <button
            type="button"
            disabled={safeIndex >= sections.length - 1}
            onClick={() => goToSection(safeIndex + 1)}
            className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${t.border} ${t.btnGhostHover}`}
          >
            <span>Próximo</span>
            <ChevronRight size={15} />
          </button>
        </footer>
      </div>
    </div>
  );
};
