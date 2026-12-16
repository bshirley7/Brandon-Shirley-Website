import { Principle } from './Wordmarks';
import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Maximize2, FileCheck2, Check } from 'lucide-react';
import { process as steps } from './focus';
import { useClock, useVisible } from './Scenes';
import { Brand } from './Brand';
import { radarRecords } from './FeatureFrames';
import medical from './media/medical.webp';
import city from './media/phoenix.webp';
const thumbs = [medical, city, medical, city, medical];
const stepTime = 8,
  total = steps.length * stepTime;
const pad = (n) => String(Math.floor(n)).padStart(2, '0');
const stamp = (s) => '00:' + pad(s) + ':' + pad((s * 24) % 24);
export function Timeline({ engaged, showWork }) {
  const [running, play] = useState(false);
  const area = useRef(null);
  const visible = useVisible(area);
  const [t, set] = useClock(running && !engaged && visible, total, false);
  const index = Math.min(steps.length - 1, Math.floor(t / stepTime));
  const [stage, title, body, output] = steps[index];
  useEffect(() => {
    if (t >= total) play(false);
  }, [t]);
  function toggle() {
    if (t >= total) set(0);
    play(!running);
  }
  function seek(time) {
    set(time);
    play(false);
  }
  return (
    <section className="timeline" id="approach" ref={area} aria-labelledby="howTitle">
      <div className="frame">
        <div className="timeline-top">
          <h2 id="howTitle">How I work</h2>
        </div>
        <div className="principle">
          <h3 className="why-art">
            <Principle />
          </h3>
          <p>
            Before I build anything, I ask who needs to make a decision, what’s at stake and how
            we’ll know we’ve helped. Those answers guide what I build first and what I leave out.
          </p>
        </div>
        <div className="timeline-top project-head">
          <span>Case study</span>
          <button className="quiet" onClick={() => showWork('radar')}>
            <Brand id="radar" inverse /> <Maximize2 size={15} aria-hidden="true" />
          </button>
        </div>
        <div className="monitor">
          <div className="script" key={stage}>
            <div className="clip-tag">{stage}</div>
            <h3>{title}</h3>
            <p>{body}</p>
            <div className="deliverable">
              <FileCheck2 size={18} />
              {output}
            </div>
          </div>
          <div className="edit-preview" data-frame={index}>
            <img src={medical} loading="lazy" alt="" />
            <div className="story-scene" key={stage}>
              {index === 0 ? (
                <div className="question">
                  When does a sale begin?<span>Before opening day.</span>
                </div>
              ) : (
                <>
                  {index < 3 &&
                    radarRecords.map(({ source: name }, i) => (
                      <div className="file" key={name}>
                        <span>0{i + 1}</span>
                        {name}
                        <Check size={17} />
                      </div>
                    ))}
                  {index > 1 && (
                    <div className="packet">
                      <span>Sample lead · Tampa, FL</span>
                      <strong>{index === 4 ? 'First call' : 'New cardiology practice'}</strong>
                      {index === 3 ? (
                        <>
                          <p>
                            Specialty <b>Cardiology</b>
                          </p>
                          <p>
                            Filing agent <b>Exclude from calls</b>
                          </p>
                        </>
                      ) : (
                        <p>
                          {index === 4 ? (
                            <>
                              Ask for <b>Practice manager</b>
                            </>
                          ) : (
                            <>
                              One practice <b>3 sources</b>
                            </>
                          )}
                        </p>
                      )}
                      {index === 4 && (
                        <p>
                          Ask about <b>Equipment plans</b>
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
        <div className="edit-controls">
          <button
            className="round"
            aria-label={
              running ? 'Pause timeline' : t === total ? 'Replay timeline' : 'Play timeline'
            }
            onClick={toggle}
          >
            {running ? (
              <Pause size={17} fill="currentColor" />
            ) : t === total ? (
              <RotateCcw size={17} />
            ) : (
              <Play fill="currentColor" size={16} />
            )}
          </button>
          <time>
            {stamp(t)} <span>/ {stamp(total)}</span>
          </time>
          <span>Play or choose a step</span>
        </div>
        <div className="tracks" style={{ '--time': (t / total) * 100 + '%' }}>
          <div className="ruler">
            {steps.map((s, i) => (
              <span key={i}>{pad(i * stepTime)}s</span>
            ))}
          </div>
          <input
            type="range"
            min="0"
            max={total}
            value={t}
            step=".05"
            aria-label="Move through the five stages of Cardiology Radar"
            aria-valuetext={stage + ' at ' + Math.round(t) + ' seconds'}
            onChange={(e) => seek(+e.target.value)}
          />
          <div className="clips">
            {steps.map(([name], i) => (
              <button
                key={name}
                onClick={() => seek(i * stepTime)}
                aria-pressed={index === i}
                aria-label={'Jump to ' + name}
              >
                <div className="thumbs">
                  {[0, 1, 2, 3].map((j) => (
                    <img
                      key={j}
                      loading="lazy"
                      src={thumbs[(i + (j > 2 ? 1 : 0)) % thumbs.length]}
                      alt=""
                      style={{ objectPosition: j * 29 + 6 + '% center' }}
                    />
                  ))}
                </div>
                <span>{name}</span>
              </button>
            ))}
          </div>
          <div className="playhead" />
        </div>
      </div>
    </section>
  );
}
