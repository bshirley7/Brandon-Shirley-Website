import React, { useState } from 'react';
import { ChevronRight, Plus } from 'lucide-react';
import { creativeWork } from './work';
export function FocusStudy({ open }) {
  const [play, start] = useState(false),
    [detail, crop] = useState(false);
  return (
    <div className="huvi-cut">
      <div className="cut-title">
        <h3>HUVI Clean Revolution</h3>
        <p>Creative direction · Brand strategy · Post-production</p>
      </div>
      <div className="film-grid">
        <div className="film-main">
          <div className="film-window">
            {play ? (
              <iframe
                title="HUVI launch film"
                src="https://www.youtube-nocookie.com/embed/S0dsqL7ZLe8?autoplay=1&playsinline=1&rel=0"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen={true}
              />
            ) : (
              <button type="button" onClick={() => start(true)}>
                <img src={creativeWork[0].photo} alt={''} loading="lazy" />
                <span>
                  <b aria-hidden={true}>▶</b>Play sizzle reel
                </span>
              </button>
            )}
          </div>
          <div className="film-links">
            <button onClick={() => open('creative-0')}>
              Behind the campaign <Plus size={16} />
            </button>
            <a href="https://www.youtube.com/watch?v=S0dsqL7ZLe8" target="_blank" rel="noopener">
              Watch on YouTube <Plus size={16} />
            </a>
          </div>
        </div>
        <div className="film-boards">
          {['/assets/framing.svg', creativeWork[0].photo].map((src, j) => (
            <figure key={src}>
              <div className={'study-screen drawing' + (detail ? '' : ' wide')}>
                <img
                  src={src}
                  alt={j ? creativeWork[0].alt : 'Retrospective HUVI framing sketch'}
                />
              </div>
              <figcaption>{j ? '02   Finished render' : '01   Retrospective sketch'}</figcaption>
            </figure>
          ))}
          <button className="crop-cut" onClick={() => crop(!detail)}>
            {detail ? 'Show full shot' : 'Try a tighter crop'}
          </button>
        </div>
      </div>
      <div className="cut-note">
        <p>What gets lost in a close-up?</p>
        <div>
          <p>
            A tight shot highlights the controls. Pull back and the side brush tells you what the
            product does. A sketch lets the team make that call before rendering a single frame.
          </p>
          <button onClick={() => open('hom')}>
            Try the kitchen prototype in hôm <Plus size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
export function AwardsStudy({ open }) {
  const [step, choose] = useState(0);
  const shots = [
    [
      'Wide shot',
      'SHA_STAGE_SAMPLE_0000',
      'Color-coded virtual displays surrounding a stand-in on the awards stage',
      'Each color marks a separate display surface. The wide shot let us check the height and spacing of the panels against a presenter.',
    ],
    [
      'Close-up',
      'SHA_STAGE_SAMPLE_0002',
      'Virtual presenter framed against the center and side panels',
      'Move in tight and the outer panels disappear. The central display has to carry the shot. We used Vizrt and Mo-Sys camera tracking to keep the virtual set in perspective.',
    ],
    [
      'Graphics',
      'SHA-Winners_SAMPLE_00000',
      'A winner’s portrait, name and award arranged across the five display areas',
      'This is the flat artwork for a winner announcement. The portrait and name sit on separate panels, so the team could update the displays independently.',
    ],
    [
      'On air',
      '2021SHA_SET',
      'Host on the finished blue virtual set at the 68th Scripps Howard Awards',
      'In the broadcast, the host stands beside the title panel. The awards identity stays in frame with her, even after the camera moves in.',
    ],
  ];
  const shot = shots[step];
  return (
    <section id="scripps" className="sha-case" aria-labelledby="sha-title">
      <p className="eyebrow">68th Scripps Howard Awards</p>
      <div className="sha-intro">
        <h3 id="sha-title">Eight weeks to reinvent a national awards show.</h3>
        <div>
          <p>
            When the show moved to remote production, we had eight weeks to rethink how we’d
            interview the judges and put the host on a virtual stage.
          </p>
          <p>
            I led creative direction and worked with WXYZ engineers in Detroit to set up remote
            interviews with more than 50 judges. We prepared the show for three digital platforms
            and more than 61 TV stations.
          </p>
        </div>
      </div>
      <div className="sha-demo">
        <div className="sha-frame">
          <img
            key={shot[1]}
            src={'/images/scripps-howard/' + shot[1] + '.png'}
            alt={shot[2]}
            loading="lazy"
          />
        </div>
        <div className="sha-panel">
          <h4>Inside the virtual set</h4>
          <div className="sha-picks" role="group" aria-label="Explore the production stages">
            {shots.map(([label], j) => (
              <button type="button" key={label} aria-pressed={step === j} onClick={() => choose(j)}>
                {label}
              </button>
            ))}
          </div>
          <p aria-live="polite">{shot[3]}</p>
          <button
            type="button"
            className="sha-next"
            onClick={() => choose((step + 1) % shots.length)}
          >
            {step === shots.length - 1
              ? 'Back to the wide shot'
              : 'Next up · ' + shots[step + 1][0]}
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div className="cut-note">
        <p>What’s ready to go live?</p>
        <div>
          <p>
            On a virtual set, the director needs to see what the camera will capture before calling
            the shot. I carried that idea into Mosaic, where operators can preview cameras, lighting
            and graphics together before switching scenes.
          </p>
          <button onClick={() => open('mosaic')}>
            See how Mosaic works <Plus size={16} />
          </button>
        </div>
      </div>
      <div className="sha-end">
        <h3>
          The tools changed. <span>The responsibility stayed the same.</span>
        </h3>
        <p>
          Understand the problem. Bring the right people and technology together. Build something
          that works when it matters.
        </p>
      </div>
    </section>
  );
}
