import { useEffect, useRef, useState } from 'react';
import { useReducedMotion, useScrollTilt } from '../lib/motion';

// A working replica of the Thekedar dashboard with sample data, so visitors can try the product.
const BUDGET = 960000;
const LABOUR_BEFORE_TODAY = 45800;
const PAYABLE_BEFORE_TODAY = 1700;
const INITIAL_CREW = [
  { name: 'Ramesh', role: 'Mason', wage: 800, present: true },
  { name: 'Suresh', role: 'Helper', wage: 500, present: true },
  { name: 'Lakhan', role: 'Carpenter', wage: 900, present: false },
  { name: 'Mohan', role: 'Helper', wage: 500, present: false },
  { name: 'Gita', role: 'Helper', wage: 500, present: true },
];
const INITIAL_EXPENSES = [
  { what: 'Bricks · 2,000 pcs', when: 'Mar 26', amount: 18000 },
  { what: 'Cement · 40 bags', when: 'Mar 24', amount: 16400 },
  { what: 'Steel · 300 kg', when: 'Mar 21', amount: 21600 },
  { what: 'Tractor hire', when: 'Mar 18', amount: 3500 },
];
const QUICK_ADD = [
  { what: 'Cement · 6 bags', label: 'Cement', amount: 2500 },
  { what: 'Transport', label: 'Transport', amount: 1200 },
  { what: 'Sand · 1 load', label: 'Sand', amount: 4800 },
];

const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

// Counts a number towards its new value.
function Money({ value, className }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (reduced) {
      setShown(value);
      from.current = value;
      return undefined;
    }
    const start = performance.now();
    const a = from.current;
    let frame = requestAnimationFrame(function step(t) {
      const k = Math.min(1, (t - start) / 600);
      setShown(a + (value - a) * (1 - Math.pow(1 - k, 3)));
      if (k < 1) frame = requestAnimationFrame(step);
      else from.current = value;
    });
    return () => {
      cancelAnimationFrame(frame);
      from.current = value;
    };
  }, [value, reduced]);
  return <b className={className}>{inr(shown)}</b>;
}

export function ThekedarDemo() {
  const [tab, setTab] = useState('dash');
  const [crew, setCrew] = useState(INITIAL_CREW);
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [extra, setExtra] = useState(68433);
  const [formOpen, setFormOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [flash, setFlash] = useState(false);
  const frameRef = useRef(null);
  useScrollTilt(frameRef, 1);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 1800);
    return () => clearTimeout(t);
  }, [toast]);

  const todayWages = crew.reduce((sum, c) => sum + (c.present ? c.wage : 0), 0);
  const labour = LABOUR_BEFORE_TODAY + todayWages;
  const spent = labour + extra;
  const remaining = BUDGET - spent;
  const pct = (spent / BUDGET) * 100;
  const presentCount = crew.filter((c) => c.present).length;

  const logExpense = (q) => {
    setExtra((v) => v + q.amount);
    setExpenses((list) => [{ what: q.what, when: 'Today', amount: q.amount, fresh: true }, ...list.map((e) => ({ ...e, fresh: false }))]);
    setFlash(true);
    setTimeout(() => setFlash(false), 700);
    setToast(`${q.what} logged · ${inr(q.amount)}`);
  };

  const toggle = (i) => {
    const c = crew[i];
    setCrew(crew.map((x, j) => (j === i ? { ...x, present: !x.present } : x)));
    setToast(`${c.name} marked ${c.present ? 'absent' : 'present'}, wages updated`);
  };

  const TABS = [
    ['dash', 'Dashboard'],
    ['att', 'Attendance'],
    ['exp', 'Expenses'],
  ];

  return (
    <div className="persp">
      <div className="browser" ref={frameRef}>
        <div className="bar">
          <i />
          <i />
          <i />
          <span>thekedar.gharbnao.in</span>
          <em className="try">Try it: log an expense or mark attendance</em>
        </div>
        <div className="tk">
          <div className="tk-nav">
            <b className="tk-logo">Thekedar</b>
            <span className="tk-proj">Dream Home · Const</span>
            <div className="tk-tabs" role="tablist" aria-label="Thekedar sections">
              {TABS.map(([id, label]) => (
                <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
                  {label}
                </button>
              ))}
            </div>
            <span className="tk-av" aria-hidden="true">
              S
            </span>
          </div>

          {tab === 'dash' && (
            <div className="tk-view">
              <div className="tk-head">
                <div>
                  <h5>Hello, Sanjeet!</h5>
                  <p>Project overview · today</p>
                </div>
                <button type="button" className="tk-btn ghost" onClick={() => setToast('Site report PDF generated')}>
                  Export report
                </button>
              </div>
              <div className="tk-hero">
                <div className="tk-fund">
                  <span className="tk-k">Remaining site fund</span>
                  <Money value={remaining} className={flash ? 'flash' : undefined} />
                  <p>Available from {inr(BUDGET)} fixed budget</p>
                  <div className="tk-acts">
                    <button type="button" className="tk-btn pri" aria-expanded={formOpen} onClick={() => setFormOpen((v) => !v)}>
                      Log expense
                    </button>
                    <button type="button" className="tk-btn out" onClick={() => setTab('exp')}>
                      View reports
                    </button>
                  </div>
                  {formOpen && (
                    <div className="tk-form">
                      <span>Quick add</span>
                      {QUICK_ADD.map((q) => (
                        <button key={q.what} type="button" onClick={() => logExpense(q)}>
                          {q.label} {inr(q.amount)}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="tk-snap">
                  <span className="tk-k">Project snapshot</span>
                  <div className="tk-g2">
                    <div className="tk-mini">
                      <small>Start date</small>
                      <b>Feb 25, 2026</b>
                    </div>
                    <div className="tk-mini">
                      <small>Location</small>
                      <b>Kajaha</b>
                    </div>
                  </div>
                  <span className="tk-k">Spending analysis</span>
                  <div className="tk-g2">
                    <div className="tk-mini">
                      <small>Labour earnings</small>
                      <Money value={labour} />
                    </div>
                    <div className="tk-mini">
                      <small>Extra expenses</small>
                      <Money value={extra} />
                    </div>
                  </div>
                  <div className="tk-prog">
                    <div>
                      <span>
                        Total spent: <Money value={spent} />
                      </span>
                      <span className="tk-pct">{pct.toFixed(1)}% used</span>
                    </div>
                    <i>
                      <em style={{ width: `${pct}%` }} />
                    </i>
                  </div>
                </div>
              </div>
              <div className="tk-stats">
                <div style={{ '--c': '#f97316' }}>
                  <small>Total payable</small>
                  <Money value={PAYABLE_BEFORE_TODAY + todayWages} />
                </div>
                <div style={{ '--c': '#0ea5e9' }}>
                  <small>Advances held</small>
                  <b>₹7,150</b>
                </div>
                <div style={{ '--c': '#10b981' }}>
                  <small>Total paid</small>
                  <b>₹40,750</b>
                </div>
                <div style={{ '--c': '#e11d48' }}>
                  <small>Wait payment</small>
                  <b>3</b>
                </div>
              </div>
            </div>
          )}

          {tab === 'att' && (
            <div className="tk-view">
              <div className="tk-head">
                <div>
                  <h5>Attendance</h5>
                  <p>
                    Today · {presentCount} of {crew.length} present · {inr(todayWages)} in wages
                  </p>
                </div>
              </div>
              <ul className="tk-list">
                {crew.map((c, i) => (
                  <li key={c.name}>
                    <div className="who">
                      <b>{c.name}</b>
                      <span>
                        {c.role} · {inr(c.wage)}/day
                      </span>
                    </div>
                    <button type="button" className="tk-pa" aria-pressed={c.present} aria-label={`${c.name} present`} onClick={() => toggle(i)}>
                      {c.present ? 'Present' : 'Absent'}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === 'exp' && (
            <div className="tk-view">
              <div className="tk-head">
                <div>
                  <h5>Expenses</h5>
                  <p>Most recent first</p>
                </div>
                <button type="button" className="tk-btn pri" onClick={() => setTab('dash')}>
                  Back to dashboard
                </button>
              </div>
              <ul className="tk-list">
                {expenses.map((e, i) => (
                  <li key={`${e.what}-${expenses.length - i}`} className={e.fresh ? 'new' : undefined}>
                    <div className="who">
                      <b>{e.what}</b>
                      <span>{e.when}</span>
                    </div>
                    <span className="amt">{inr(e.amount)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={`tk-toast${toast ? ' on' : ''}`} role="status" aria-live="polite">
            {toast}
          </div>
        </div>
      </div>
    </div>
  );
}
