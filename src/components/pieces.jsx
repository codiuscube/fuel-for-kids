import { createContext, useContext } from 'react';
import { WHY } from '../data/vehicles';
import { HORIZONS, LIGHT_FIRST_YEAR_CAP, money } from '../lib/cost';
import RangeInput from './RangeInput';

// ---------------------------------------------------------------------------
// Shared small pieces: the "why this number" popovers, the bar primitives, and
// the assumptions panel that the sliders live in.
// ---------------------------------------------------------------------------

export const WhyContext = createContext({ open: null, toggle: () => {} });
export const useWhy = (id) => {
  const { open, toggle } = useContext(WhyContext);
  return [open === id, () => toggle(id)];
};

export const Spec = ({ id, label, value, frac, why }) => {
  const [open, toggle] = useWhy(id);
  return (
    <>
      <div className="spec" data-why={why || undefined} onClick={why ? toggle : undefined}>
        <div className="k">{label}</div>
        <div className="v">{value}</div>
        <div className="bar">
          <i style={{ width: `${Math.max(2, Math.min(100, frac * 100)).toFixed(1)}%` }} />
        </div>
      </div>
      {why && open && <div className="whybox">{why}</div>}
    </>
  );
};

// One documented failure, with its source note behind the same tap-to-explain
// affordance the spec bars use.
const KnownRow = ({ id, item }) => {
  const [open, toggle] = useWhy(id);
  return (
    <>
      <div className="knownrow" onClick={toggle}>
        <span className="kc">{item.c}</span>
        <span className="ka">
          {item.at[0]}&ndash;{item.at[1]}k mi
        </span>
        <span className="kv">{item.covered ? 'warranty' : money(item.expected)}</span>
      </div>
      {open && (
        <div className="whybox">
          {item.src}. The repair runs about {money(item.usd)}, roughly {Math.round(item.p * 100)}% of
          these cars ever need it, and you will drive through {Math.round(item.share * 100)}% of the
          window it lands in
          {item.covered ? ' — though factory coverage would still be paying at that point' : ''}.
        </div>
      )}
    </>
  );
};

// The known big-ticket failures for a listing. Only the ones whose odometer
// window overlaps your ownership horizon are shown — a failure you will drive past
// before you ever reach it is not a cost.
export const KnownIssues = ({ cid, items = [], total = 0, status }) => {
  const live = items.filter((i) => i.inWindow);
  if (!live.length) {
    // Say which kind of empty this is. "Nothing qualified" and "nobody has
    // looked" are different facts, and only one of them is reassuring.
    if (status?.state === 'clear') {
      return (
        <p className="fine knownclear">
          <b>No big-ticket pattern found.</b> {status.note}
        </p>
      );
    }
    return (
      <p className="fine knownclear">
        <b>Not reviewed for known issues yet.</b> This nameplate has not been through the
        documented-failure check, so read the blank as unknown rather than clean.
      </p>
    );
  }
  return (
    <div className="known">
      <div className="knownhead">
        <span>Known issues</span>
        <b>{total > 0 ? money(total) : 'covered'}</b>
      </div>
      {live.map((i, n) => (
        <KnownRow key={`${i.c}-${n}`} id={`${cid} known ${i.c} ${n}`} item={i} />
      ))}
      <p className="fine">
        An expected cost, not a quote, and it is already inside the maintenance line above. Each
        repair is charged at the share of its odometer window you will actually drive through, times
        how often these cars need it at all. Tap a row for the source. A service record showing the
        work already done is a fair reason to discount it.
      </p>
    </div>
  );
};

// A legend swatch that explains the cost line it stands for.
export const KeyItem = ({ id, color, label, why }) => {
  const [open, toggle] = useWhy(id);
  return (
    <>
      <span className={why ? 'q' : undefined} data-why={why || undefined} onClick={why ? toggle : undefined}>
        <i className="sw" style={{ background: `var(--${color})` }} />
        {label}
      </span>
      {why && open && <div className="whybox">{why}</div>}
    </>
  );
};

export const Slider = ({ id, label, why, out, min, max, step, value, onChange }) => {
  const [open, toggle] = useWhy(id);
  return (
    <div className="ctrl">
      <label htmlFor={id} className="q" data-why={why} onClick={toggle}>
        {label} <output>{out}</output>
      </label>
      {open && <div className="whybox">{why}</div>}
      <RangeInput id={id} min={min} max={max} step={step} value={value} onChange={onChange} />
    </div>
  );
};

// Green when the candidate gains on your car, red when it loses.
export const delta = (x) =>
  x > 0.05 ? (
    <span style={{ color: 'var(--s3)' }}> +{x.toFixed(1)}</span>
  ) : x < -0.05 ? (
    <span style={{ color: 'var(--warn-text)' }}> {x.toFixed(1)}</span>
  ) : null;

export const MxBar = ({ frac, color }) => (
  <div className="mxb">
    <i
      style={{
        width: `${Math.max(3, Math.min(100, frac * 100)).toFixed(1)}%`,
        background: `var(--${color})`,
      }}
    />
  </div>
);

export const LgLine = ({ lab, base, val, max, cls, unit, frunk }) => {
  const bw = (Math.min(base, val) / max) * 100;
  const gw = (Math.max(0, val - base) / max) * 100;
  const fw = ((frunk || 0) / max) * 100;
  const gain = val - base;
  const gainVar = cls === 'r3' ? 's3' : cls === 'r4' ? 's2' : 's1';
  return (
    <div className="lgline">
      <div className="lglab">{lab}</div>
      <div className="lgtrack">
        <div className="lgbase" style={{ width: `${bw.toFixed(1)}%` }} />
        {gain > 0.05 && (
          <div className={cls ? `lggain ${cls}` : 'lggain'} style={{ left: `${bw.toFixed(1)}%`, width: `${gw.toFixed(1)}%` }} />
        )}
        {!!frunk && (
          <div
            className="lggain"
            style={{ left: `${(bw + gw).toFixed(1)}%`, width: `${fw.toFixed(1)}%`, background: 'var(--s6)' }}
          />
        )}
      </div>
      <div className="lgv">
        {val.toFixed(1)}
        {unit}
        {gain > 0.05 ? (
          <span style={{ color: `var(--${gainVar})` }}> +{gain.toFixed(1)}</span>
        ) : gain < -0.05 ? (
          <span style={{ color: 'var(--warn-text)' }}> {gain.toFixed(1)}</span>
        ) : null}
      </div>
    </div>
  );
};

export const TrophyIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="8" r="6" />
    <path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5" />
  </svg>
);

export const Assumptions = ({ S, setS, idp }) => {
  const set = (k, v) => setS((prev) => ({ ...prev, [k]: v }));
  return (
    <div className="card">
      <Slider
        id={`${idp}down`}
        label="Down payment"
        why={WHY.down}
        out={money(S.down)}
        min={0}
        max={25000}
        step={500}
        value={S.down}
        onChange={(v) => set('down', v)}
      />
      <Slider
        id={`${idp}miles`}
        label="Miles per year"
        why={WHY.miles}
        out={Math.round(S.miles).toLocaleString()}
        min={6000}
        max={35000}
        step={1000}
        value={S.miles}
        onChange={(v) => set('miles', v)}
      />
      <Slider
        id={`${idp}gas`}
        label="Gasoline"
        why={WHY.gas}
        out={`$${S.gas.toFixed(2)} / gal`}
        min={2}
        max={6}
        step={0.05}
        value={S.gas}
        onChange={(v) => set('gas', v)}
      />
      <Slider
        id={`${idp}kwh`}
        label="Electricity"
        why={WHY.kwh}
        out={`$${S.kwh.toFixed(3)} / kWh`}
        min={0.08}
        max={0.5}
        step={0.001}
        value={S.kwh}
        onChange={(v) => set('kwh', v)}
      />
      <Slider
        id={`${idp}elec`}
        label="Plug-in miles on battery"
        why={WHY.elec}
        out={`${Math.round(S.elec * 100)}%`}
        min={0}
        max={100}
        step={5}
        value={Math.round(S.elec * 100)}
        onChange={(v) => set('elec', v / 100)}
      />
      <Slider
        id={`${idp}chg`}
        label="Home charger install"
        why={WHY.charger}
        out={money(S.charger)}
        min={0}
        max={6000}
        step={100}
        value={S.charger}
        onChange={(v) => set('charger', v)}
      />
      <div className="ctrl">
        <label>How long you keep it</label>
        <div className="seg">
          {HORIZONS.map((y) => (
            <button key={y} type="button" aria-pressed={S.years === y} onClick={() => set('years', y)}>
              {y} years
            </button>
          ))}
        </div>
        <p className="fine" style={{ margin: '8px 0 0' }}>
          {WHY.years}
        </p>
      </div>
      <div className="ctrl">
        <label>Loan term</label>
        <div className="seg">
          {[48, 60, 72].map((t) => (
            <button key={t} type="button" aria-pressed={S.term === t} onClick={() => set('term', t)}>
              {t} mo
            </button>
          ))}
        </div>
        <p className="fine" style={{ margin: '8px 0 0' }}>
          2026 Carnival Hybrid KFA follows this: 1.90% at 48 months, 2.99% at 60, 3.99% at 72.
          A few other specials stay locked to the term on the card.
        </p>
      </div>
      <div className="ctrl">
        <label>Business write-off</label>
        <div className="seg">
          {[
            [true, 'On'],
            [false, 'Off'],
          ].map(([v, l]) => (
            <button key={l} type="button" aria-pressed={!!S.biz === v} onClick={() => set('biz', v)}>
              {l}
            </button>
          ))}
        </div>
        <p className="fine" style={{ margin: '8px 0 0' }}>{WHY.biz}</p>
      </div>
      {S.biz && (
        <>
          <Slider
            id={`${idp}taxNow`}
            label="Tax rate, 2026 (write-off)"
            why={`Your top rate this year. Full-size SUVs write off the whole price plus sales tax; everything else is capped at ${money(LIGHT_FIRST_YEAR_CAP)}.`}
            out={`${Math.round(S.taxNow * 100)}%`}
            min={10}
            max={45}
            step={1}
            value={Math.round(S.taxNow * 100)}
            onChange={(v) => set('taxNow', v / 100)}
          />
          <Slider
            id={`${idp}taxLater`}
            label="Tax rate, 2027 (paid back)"
            why="When it becomes the family car, about 90% of the write-off is taxed back as income at next year's rate."
            out={`${Math.round(S.taxLater * 100)}%`}
            min={10}
            max={45}
            step={1}
            value={Math.round(S.taxLater * 100)}
            onChange={(v) => set('taxLater', v / 100)}
          />
        </>
      )}
    </div>
  );
};
