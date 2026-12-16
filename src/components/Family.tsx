import { CHAPTERS, GLYPH_PATH, HERE, NEXT, NEXT_LOOPS, PREV, WORDS, onNight, type Chapter } from '@/lib/family';
import type { CSSProperties } from 'react';

// Shared family markup (kit: docs/family-kit/snippets/blog.html), ported to JSX.
// Class names, rel="me" and aria stay identical to the kit so glyphsmith-family.css styles them.

const c = (color: string) => ({ '--gs-c': color }) as CSSProperties;

export function Glyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 413.5 258" aria-hidden="true" focusable="false">
      <path d={GLYPH_PATH} />
    </svg>
  );
}

/** Opening line for the hero (N.2): chapter kicker + the sentence. */
export function Opening() {
  return (
    <p className="gs-opening">
      <span className="gs-opening__mark">
        <b>Chapter {HERE.numeral}</b> · {HERE.chapterTitle}
      </span>{' '}
      {HERE.opening}
    </p>
  );
}

/** Chapter handoff (N.3.3): the block directly above the footer on home and at a post's end. */
export function ChapterHandoff() {
  const plate = (n: Chapter, dir: 'prev' | 'next') => (
    <a className={`gs-plate gs-chapters__${dir}`} href={n.url} rel="me" style={c(onNight(n))}>
      <span className="gs-chapters__mark">
        {dir === 'prev' && <><span className="gs-chapters__arrow" aria-hidden="true">←</span> </>}
        <span className="gs-vh">{dir === 'prev' ? 'Previous' : 'Next'}: </span>
        {dir === 'next' && NEXT_LOOPS ? <>Back to the start · <b>Chapter {n.numeral}</b></> : <><b>Chapter {n.numeral}</b> · {n.chapterTitle}</>}
        {dir === 'next' && <> <span className="gs-chapters__arrow" aria-hidden="true">→</span></>}
      </span>
      <span className="gs-chapters__domain">{n.domain}</span>
      <span className="gs-chapters__line">{n.openingFirst}</span>
    </a>
  );
  return (
    <nav className="gs-chapters" aria-label="Chapters of the story">
      {PREV ? plate(PREV, 'prev') : (
        <div className="gs-plate gs-chapters__prev is-start"><span className="gs-chapters__mark">This is the first chapter</span></div>
      )}
      {plate(NEXT, 'next')}
    </nav>
  );
}

/** Story map (N.3.4): all seven chapters in story order, this one marked "you are here". */
export function StoryMap() {
  return (
    <div className="gs-map">
      <h2 className="gs-map__h">The story so far</h2>
      <ol className="gs-map__list" aria-label="The story so far">
        {CHAPTERS.map((ch) => {
          const heat = ch.chapter < HERE.chapter ? 'is-forged' : ch.chapter === HERE.chapter ? 'is-heating' : 'is-cold';
          const sr = `Chapter ${WORDS[ch.chapter]}, ${ch.chapterTitle.toLowerCase()}, ${ch.domain}`;
          const inner = (
            <>
              {ch.hub ? <Glyph className="gs-map__s" /> : <span className={`gs-heat ${heat}`} aria-hidden="true" />}
              <span className="gs-map__n" aria-hidden="true">Ch. {ch.numeral}</span>
              <span className="gs-map__d" aria-hidden="true">{ch.domain}</span>
              {ch === HERE ? (
                <>
                  <span className="gs-map__here" aria-hidden="true">you are here</span>
                  <span className="gs-vh">{sr}, you are here</span>
                </>
              ) : (
                <>
                  <span className="gs-map__t" aria-hidden="true">{ch.chapterTitle}</span>
                  <span className="gs-vh">{sr}</span>
                </>
              )}
            </>
          );
          return (
            <li key={ch.domain} className={`gs-map__st ${heat}`} style={c(onNight(ch))}>
              {ch === HERE ? <span aria-current="page">{inner}</span> : <a href={ch.url} rel="me">{inner}</a>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
