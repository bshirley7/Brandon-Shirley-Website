import React from 'react';
import './brands.css';
import cronkite from './media/brands/cronkite.webp';
import cronkiteWhite from './media/brands/cronkite-reversed.webp';
import radar from './media/brands/radar.svg';
import radarWhite from './media/brands/radar-reversed.svg';
import ai from './media/brands/ai.svg';
import aiWhite from './media/brands/ai-reversed.svg';
import dsi from './media/brands/dsi.svg';
import newsletter from './media/brands/newsletter.svg';
import labyrinth from './media/brands/labyrinth.svg';
import mosaic from './media/brands/mosaic.svg';
import tempest from './media/brands/tempest.svg';
import triton from './media/brands/triton.webp';
import labelle from './media/brands/labelle.svg';

// Official artwork stays separate from organization credits. Cronkite+ uses the paired school lockup.
const marks = {
  cronkite: ['Cronkite+', cronkite, cronkiteWhite],
  radar: ['Cardiology Radar', radar, radarWhite],
  ai: ['AI Studio', ai, aiWhite],
  dsi: ['Decision Super Intelligence', dsi],
  newsletter: ['Newsletter Studio', newsletter],
  labyrinth: ['LabyrinthOS', labyrinth],
  mosaic: ['Mosaic', mosaic],
  tempest: ['Tempest', tempest],
  labelle: ['LaBelle XL', labelle],
  triton: ['Triton Digital', triton],
};

export function Brand({ id, inverse = false }) {
  const style = 'brand-mark brand-' + id + (inverse ? ' inverse' : '');
  // These applications render their own identity in the interface.
  if (id === 'kestrel')
    return (
      <span className={style} role="img" aria-label="Kestrel">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3 2 14l6.5-2.2L12 21l3.5-9.2L22 14 12 3Zm0 4.6 2.2 2.9-2.2 5.9-2.2-5.9L12 7.6Z" />
        </svg>
        KESTREL
      </span>
    );
  if (id === 'hom')
    return (
      <svg viewBox="-1 -1 181 71" fill="none" className={style} role="img" aria-label="HOM">
        <g stroke="currentColor" strokeWidth="9">
          <path d="M4.5 0V68.5M4.5 46A18 18 0 0 1 40.5 46V68.5" />
          <circle cx="76.5" cy="46" r="18" />
          <path d="M112.5 23.5V68.5M112.5 46A15.5 18 0 0 1 143.5 46V68.5M143.5 46A15.5 18 0 0 1 174.5 46V68.5" />
        </g>
        <path stroke="#56694b" strokeWidth="7" strokeMiterlimit="6" d="M49.5 13L76.5 4L103.5 13" />
      </svg>
    );
  if (id === 'ariadne' || id === 'heraklion')
    return (
      <span role="img" className={style} aria-label={id === 'ariadne' ? 'Ariadne' : 'Heraklion'}>
        {id.toUpperCase()}
      </span>
    );
  const [name, regular, reversed] = marks[id];
  return (
    <img className={style} src={inverse && reversed ? reversed : regular} alt={name} draggable="false" />
  );
}

export function ProjectLabel({ project }) {
  const context = project.id === 'kestrel' ? 'Albatross35' : project.caption.split(' · ')[1];
  return (
    <p className="byline project-label">
      <Brand id={project.id} inverse={project.tone === 'dark'} />
      {context && <span className="brand-context">{context}</span>}
    </p>
  );
}

// HUVI and the Scripps Howard Awards are signed in the original campaign frames.
export function CreativeArtwork({ item, detail = false }) {
  return (
    <span className="campaign-frame">
      <img
        className={'campaign-image' + (detail ? ' evidence' : '')}
        src={item.photo}
        alt={item.alt}
        loading={detail ? 'eager' : 'lazy'}
      />
      {item.logo && <Brand id={item.logo} />}
    </span>
  );
}
