import {
  CheckCircle2,
  ExternalLink,
  Flame,
  Layers,
  Terminal,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function InteractiveSandbox({ project }: { project: ProjectItem }) {
  // Interactive state tailored to each project category/id
  const [selectedZone, setSelectedZone] = useState<'cauvery' | 'assam' | 'coastal'>('cauvery');
  const [irReading, setIrReading] = useState(210);
  const [walletBalance, setWalletBalance] = useState(4250);
  const [walletLogs, setWalletLogs] = useState([
    { id: 1, label: 'Campus Cafe', type: 'debit', amount: 180 },
    { id: 2, label: 'Scholarship Stipend', type: 'credit', amount: 2500 },
  ]);
  const [bloodFilter, setBloodFilter] = useState('All');
  const [codeQuery, setCodeQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState('Pavilion Stand');
  const [seatCount, setSeatCount] = useState(2);
  const [cartCount, setCartCount] = useState(2);
  const [movieFormat, setMovieFormat] = useState('IMAX 2D');

  if (project.id === 'satquery-ai') {
    const zones = {
      cauvery: { name: 'Cauvery Basin', ndwi: '0.68', risk: 'Elevated Watch', prob: '76.4%' },
      assam: { name: 'Brahmaputra Valley', ndwi: '0.89', risk: 'Critical Flood Alert', prob: '94.2%' },
      coastal: { name: 'Konkan Coastline', ndwi: '0.31', risk: 'Nominal Baseline', prob: '12.8%' },
    };
    const active = zones[selectedZone];
    return (
      <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/25 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-primary-container font-semibold">
            Interactive Satellite Tile Evaluator
          </span>
          <div className="flex gap-1.5">
            {(['cauvery', 'assam', 'coastal'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedZone(key)}
                className={`px-2.5 py-1 rounded font-mono text-[11px] cursor-pointer transition-colors ${
                  selectedZone === key
                    ? 'bg-primary-container text-on-primary-fixed font-semibold'
                    : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {zones[key].name}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 font-mono text-xs tabular-nums">
          <div className="p-2.5 rounded bg-surface-container-low">
            <span className="text-on-surface-variant block text-[11px]">NDWI Index</span>
            <span className="text-primary font-bold">{active.ndwi}</span>
          </div>
          <div className="p-2.5 rounded bg-surface-container-low">
            <span className="text-on-surface-variant block text-[11px]">Inundation Prob</span>
            <span className="text-primary-container font-bold">{active.prob}</span>
          </div>
          <div className="p-2.5 rounded bg-surface-container-low">
            <span className="text-on-surface-variant block text-[11px]">Classification</span>
            <span className="text-tertiary font-bold">{active.risk}</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'arduino-fire') {
    const isTriggered = irReading >= 600;
    return (
      <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/25 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-primary-container font-semibold flex items-center gap-1.5">
            <Flame className="w-4 h-4" />
            IR Flame Sensor Simulation (Pin A0)
          </span>
          <span
            className={`font-mono text-xs font-bold ${
              isTriggered ? 'text-error' : 'text-primary-container'
            }`}
          >
            {isTriggered ? 'RELAY ACTIVE: SPRINKLER ON' : 'STANDBY: MONITORING'}
          </span>
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between font-mono text-[11px] text-on-surface-variant tabular-nums">
            <span>Analog IR Intensity: {irReading} / 1023</span>
            <span>Threshold: 600</span>
          </div>
          <input
            type="range"
            min={50}
            max={1000}
            value={irReading}
            onChange={(e) => setIrReading(Number(e.target.value))}
            aria-label="Simulate IR flame sensor reading"
            className="w-full accent-primary-container cursor-pointer"
          />
        </div>
      </div>
    );
  }

  if (project.id === 'digital-wallet') {
    const addTransaction = (type: 'credit' | 'debit', amount: number, label: string) => {
      if (type === 'debit' && walletBalance < amount) return;
      setWalletBalance((prev) => (type === 'credit' ? prev + amount : prev - amount));
      setWalletLogs((prev) => [{ id: Date.now(), label, type, amount }, ...prev.slice(0, 3)]);
    };
    return (
      <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/25 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] text-on-surface-variant block">
              Ledger Balance
            </span>
            <span className="font-mono text-lg font-bold text-primary-container tabular-nums">
              ₹{walletBalance.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => addTransaction('credit', 500, 'Quick Top-up')}
              className="px-2.5 py-1.5 rounded bg-surface-container-high hover:bg-surface-variant text-primary font-mono text-xs cursor-pointer"
            >
              + ₹500 Credit
            </button>
            <button
              type="button"
              onClick={() => addTransaction('debit', 250, 'Utility Transfer')}
              className="px-2.5 py-1.5 rounded bg-primary-container text-on-primary-fixed font-mono text-xs font-semibold cursor-pointer"
            >
              - ₹250 Debit
            </button>
          </div>
        </div>
        <div className="space-y-1 font-mono text-xs tabular-nums">
          {walletLogs.map((log) => (
            <div
              key={log.id}
              className="flex justify-between py-1 border-b border-outline-variant/15 last:border-0"
            >
              <span className="text-on-surface-variant">{log.label}</span>
              <span className={log.type === 'credit' ? 'text-primary-container' : 'text-error'}>
                {log.type === 'credit' ? '+' : '-'}₹{log.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'blood-bank') {
    const units = [
      { group: 'O+', count: 24 },
      { group: 'A+', count: 18 },
      { group: 'B+', count: 15 },
      { group: 'AB-', count: 4 },
    ];
    const shown =
      bloodFilter === 'All' ? units : units.filter((u) => u.group === bloodFilter);
    return (
      <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/25 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-primary-container font-semibold">
            Live Inventory Snapshot
          </span>
          <div className="flex gap-1.5">
            {['All', 'O+', 'A+', 'AB-'].map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => setBloodFilter(grp)}
                className={`px-2 py-0.5 rounded font-mono text-[11px] cursor-pointer ${
                  bloodFilter === grp
                    ? 'bg-primary-container text-on-primary-fixed font-semibold'
                    : 'bg-surface-container-high text-on-surface-variant'
                }`}
              >
                {grp}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs tabular-nums">
          {shown.map((item) => (
            <div key={item.group} className="p-2 rounded bg-surface-container-low">
              <span className="text-on-surface font-bold block">{item.group}</span>
              <span className="text-primary-container">{item.count} Units</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'ipl-ticketing') {
    const tierPrice = selectedTier === 'Pavilion Stand' ? 2400 : 1200;
    const total = tierPrice * seatCount;
    return (
      <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/25 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-primary-container font-semibold">
            Stadium Fare Calculator
          </span>
          <div className="flex gap-2">
            {['Pavilion Stand', 'Fan Zone'].map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSelectedTier(tier)}
                className={`px-2.5 py-1 rounded font-mono text-[11px] cursor-pointer ${
                  selectedTier === tier
                    ? 'bg-primary-container text-on-primary-fixed font-semibold'
                    : 'bg-surface-container-high text-on-surface-variant'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-xs tabular-nums">
          <div className="flex items-center gap-2">
            <span className="text-on-surface-variant">Seats:</span>
            <button
              type="button"
              onClick={() => setSeatCount((c) => Math.max(1, c - 1))}
              className="w-6 h-6 rounded bg-surface-container-high text-on-surface cursor-pointer"
            >
              -
            </button>
            <span className="text-on-surface font-bold">{seatCount}</span>
            <button
              type="button"
              onClick={() => setSeatCount((c) => Math.min(6, c + 1))}
              className="w-6 h-6 rounded bg-surface-container-high text-on-surface cursor-pointer"
            >
              +
            </button>
          </div>
          <span className="text-primary-container font-bold">
            Total: ₹{total.toLocaleString('en-IN')}
          </span>
        </div>
      </div>
    );
  }

  if (project.id === 'code-atlas') {
    const snippets = [
      { lang: 'Python', code: '[x**2 for x in range(n) if x % 2 == 0]' },
      { lang: 'C++', code: 'sort(v.begin(), v.end(), greater<int>());' },
      { lang: 'SQL', code: 'SELECT dept, COUNT(*) FROM staff GROUP BY dept;' },
    ];
    const filtered = snippets.filter(
      (s) =>
        s.lang.toLowerCase().includes(codeQuery.toLowerCase()) ||
        s.code.toLowerCase().includes(codeQuery.toLowerCase())
    );
    return (
      <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/25 space-y-2.5">
        <input
          type="text"
          value={codeQuery}
          onChange={(e) => setCodeQuery(e.target.value)}
          placeholder="Filter cheat sheets (e.g. Python, SQL, C++)..."
          className="w-full px-3 py-1.5 rounded bg-surface-container-low text-on-surface font-mono text-xs focus:outline-none focus:ring-1 focus:ring-primary-container"
        />
        <div className="space-y-1.5 font-mono text-xs">
          {filtered.map((s) => (
            <div key={s.lang} className="p-2 rounded bg-surface-container-low">
              <span className="text-primary-container font-semibold mr-2">{s.lang}:</span>
              <span className="text-on-surface-variant">{s.code}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.id === 'tasty-bites') {
    return (
      <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/25 flex items-center justify-between gap-4 font-mono text-xs">
        <div>
          <span className="text-primary-container font-semibold block">
            Cart State Preview
          </span>
          <span className="text-on-surface-variant tabular-nums">
            {cartCount} items · Subtotal ₹{cartCount * 220}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCartCount((c) => Math.max(0, c - 1))}
            className="px-2.5 py-1 rounded bg-surface-container-high text-on-surface cursor-pointer"
          >
            Remove
          </button>
          <button
            type="button"
            onClick={() => setCartCount((c) => c + 1)}
            className="px-2.5 py-1 rounded bg-primary-container text-on-primary-fixed font-semibold cursor-pointer"
          >
            Add Dish
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/25 flex items-center justify-between gap-4 font-mono text-xs">
      <div>
        <span className="text-primary-container font-semibold block">
          Showtime Slot Selector
        </span>
        <span className="text-on-surface-variant">
          Selected Format: {movieFormat} · 19:30 IST
        </span>
      </div>
      <div className="flex gap-1.5">
        {['IMAX 2D', '4DX', 'Standard'].map((fmt) => (
          <button
            key={fmt}
            type="button"
            onClick={() => setMovieFormat(fmt)}
            className={`px-2 py-1 rounded text-[11px] cursor-pointer ${
              movieFormat === fmt
                ? 'bg-primary-container text-on-primary-fixed font-semibold'
                : 'bg-surface-container-high text-on-surface-variant'
            }`}
          >
            {fmt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-surface-container-low border border-outline-variant/30 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-surface-container flex items-center justify-between gap-4 border-b border-outline-variant/20 sticky top-0 z-10">
          <div className="min-w-0">
            <span className="font-mono text-xs text-primary-container block truncate">
              {project.path}
            </span>
            <h3
              id="project-modal-title"
              className="font-display text-xl font-bold text-on-surface truncate"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 rounded-lg bg-surface-container-high hover:bg-surface-variant text-on-surface flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          <p className="text-[15px] text-on-surface-variant leading-relaxed">
            {project.architecture.overview}
          </p>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-3 tabular-nums">
            {project.architecture.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-3 rounded-lg bg-surface-container border border-outline-variant/20"
              >
                <span className="font-mono text-[11px] text-on-surface-variant uppercase block">
                  {metric.label}
                </span>
                <span className="font-mono text-sm font-bold text-primary-container">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          {/* Interactive Preview Widget */}
          <div className="space-y-2">
            <span className="font-mono text-[11px] font-semibold text-outline uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-primary-container" />
              Interactive System Preview
            </span>
            <InteractiveSandbox project={project} />
          </div>

          {/* Key Highlights */}
          <div className="space-y-2">
            <span className="font-mono text-[11px] font-semibold text-outline uppercase tracking-wider">
              Engineering Highlights
            </span>
            <ul className="space-y-2">
              {project.architecture.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-on-surface-variant"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary-container shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2 font-mono text-xs text-on-surface-variant">
              {project.tags.join(' · ')}
            </div>
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container hover:bg-primary text-on-primary-fixed font-mono text-xs font-bold transition-colors"
            >
              <Terminal className="w-4 h-4" />
              <span>View on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
