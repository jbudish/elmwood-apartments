// Standalone, dependency-free (React only) component kit for these dashboards.
// Implements exactly the pieces these dashboards use: Page, Section, Text, Callout,
// Table, Properties, Button, Select, LineChart, useGrokTheme, plus React re-exports.
import {
  Children, Fragment, cloneElement, isValidElement, useEffect, useMemo, useRef, useState,
} from "react";
import type {
  ChangeEvent, CSSProperties, KeyboardEvent, MouseEvent, ReactElement, ReactNode,
} from "react";
import "./kit.css";

export { Fragment, useEffect, useMemo, useRef, useState };
export type { ChangeEvent, CSSProperties, KeyboardEvent, MouseEvent, ReactNode };

/* ------------------------------------------------------------------ theme */

type TextStyle = { fontSize: string; lineHeight: string; letterSpacing: string };
const ts = (size: number, line: number, ls = "0"): TextStyle => ({ fontSize: `${size}px`, lineHeight: `${line}px`, letterSpacing: ls });

export const theme = {
  kind: "light" as "light" | "dark",
  bg: { base: "#FCFCFC", subtle: "#F4F4F4", elevated: "#FFFFFF" },
  text: {
    primary: "#141414", secondary: "#14141499", tertiary: "#14141466",
    onColor: "#FCFCFC", onPrimary: "#FCFCFC", accent: "#0A66FF", success: "#009957", warning: "#C77800", danger: "#C21D2E",
    accentDeep: "#0B3D91", successDeep: "#00552F", warningDeep: "#6B4400", dangerDeep: "#7A0F1B",
  },
  fill: {
    primary: "#070707", primaryHover: "#2F2F2F", secondary: "#14141417", secondaryHover: "#14141426",
    hover: "#1414140F", pressed: "#14141417", accent: "#0A66FF", controlChecked: "#141414",
    accentSubtle: "#0A66FF17", successSubtle: "#00995717", warningSubtle: "#C7780017", dangerSubtle: "#C21D2E17",
  },
  border: { subtle: "#1414140D", weak: "#1414141A", default: "#14141426", strong: "#1414144D", focus: "#14141466" },
  font: {
    family: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    heading1: ts(28, 34, "-0.02em"), heading2: ts(20, 26, "-0.012em"), heading3: ts(16, 22),
    body1: ts(15, 22), body2: ts(14, 20), subtext: ts(13, 18), table: ts(13, 18), metric: ts(28, 34, "-0.02em"),
    label: ts(12, 16), caption: ts(12, 16), code: ts(13, 20),
  },
  weight: { regular: 400, medium: 500, semibold: 600 },
  radius: { sm: 4, md: 8, lg: 12, xl: 16, full: 9999 },
  motion: { hover: "120ms", easing: "ease" },
  dataviz: {
    categorical: ["#2F7BFF", "#F2B01E", "#17B8C9"],
    other: "#B5B5B5", negative: "#E5484D", singleSeriesRest: "#BBD4FF", areaAlpha: "29", bandAlpha: "40",
  },
};
export type GrokTheme = typeof theme;
export function useGrokTheme(): GrokTheme { return theme; }

/* ------------------------------------------------------------------- text */

export function Text({ children }: { children?: ReactNode }) {
  return <p className="g-text">{children}</p>;
}

/* ---------------------------------------------------------------- callout */

type Tone = "success" | "warning" | "danger";
const ICONS: Record<string, string> = {
  info: "M12 8h.01M11 12h1v5h1 M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z",
  success: "M8 12l3 3 5-6 M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z",
  warning: "M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  danger: "M12 8v5M12 16h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z",
};
export function Callout({ lead, tone, children }: { lead?: string; tone?: "info" | Tone; children?: ReactNode }) {
  if (!lead && (children === undefined || children === null || children === false || children === "")) return null;
  return (
    <div className={`g-callout ${tone ?? ""}`} role="note">
      {tone ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={ICONS[tone]} />
        </svg>
      ) : null}
      <div className="g-callout-body">
        {lead ? <span className="g-callout-lead">{lead}</span> : null}
        {children}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- buttons */

export function Button({ label, onClick, variant, disabled }: {
  label: string; onClick: () => unknown; variant?: "primary" | "quiet"; disabled?: boolean;
  icon?: "arrow-up" | "calendar" | "play" | "plus" | "refresh";
}) {
  if (!label) return null;
  return (
    <button type="button" className={`g-btn ${variant === "primary" ? "primary" : ""}`} disabled={disabled} onClick={() => { void onClick(); }}>
      {label}
    </button>
  );
}

/* ----------------------------------------------------------------- select */

export function Select<T extends string = string>({ label, options, value, onChange, placeholder, disabled }: {
  label?: string;
  options: readonly (T | { value: T; label: string })[];
  value: T;
  onChange: (value: T) => void;
  placeholder?: string;
  disabled?: boolean;
}) {
  const opts = options.map((o) => (typeof o === "string" ? { value: o as T, label: o as string } : o));
  const known = opts.some((o) => o.value === value);
  return (
    <label className="g-field">
      {label ? <span className="g-field-label">{label}</span> : null}
      <span className="g-select">
        <select
          value={known ? value : ""}
          disabled={disabled}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => onChange(e.target.value as T)}
        >
          {!known ? <option value="" disabled>{placeholder ?? ""}</option> : null}
          {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4" /></svg>
      </span>
    </label>
  );
}

/* ------------------------------------------------------------------ table */

type TableCell = string | { text: string; tone?: Tone } | ReactNode;
const NUMERIC = /^[\s(+\-−–$€£]*\d[\d,]*(\.\d+)?\s*(%|x|k|K|M|B|\))?\s*\)?$|^[\s—–\-−]*$/;
function cellText(c: TableCell): string | null {
  if (typeof c === "string") return c;
  if (typeof c === "number") return String(c);
  if (c && typeof c === "object" && !isValidElement(c) && "text" in (c as object)) return (c as { text: string }).text;
  return null;
}
export function Table({ columns, rows, emphasis, align }: {
  columns: readonly string[];
  rows: readonly (readonly TableCell[])[];
  emphasis?: number;
  align?: readonly ("auto" | "start" | "end")[];
}) {
  const ncols = Math.max(columns.length, ...rows.map((r) => r.length), 0);
  const colAlign: ("start" | "end")[] = [];
  for (let c = 0; c < ncols; c++) {
    const a = align?.[c] ?? "auto";
    if (a !== "auto") { colAlign.push(a); continue; }
    if (c === 0) { colAlign.push("start"); continue; }
    const texts = rows.map((r) => (r[c] === undefined ? null : cellText(r[c]))).filter((t): t is string => t !== null && t !== "");
    colAlign.push(texts.length > 0 && texts.every((t) => NUMERIC.test(t)) ? "end" : "start");
  }
  const heads: string[] = Array.from({ length: ncols }, (_, c) => columns[c] ?? "");
  return (
    <div className="g-table-wrap">
      <table className={`g-table ${ncols >= 5 ? "many" : ""}`}>
        <thead>
          <tr>{heads.map((h, c) => <th key={c} className={colAlign[c]}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {Array.from({ length: ncols }, (_, c) => {
                const cell = r[c];
                let content: ReactNode = cell as ReactNode;
                let toneCls = "";
                if (cell && typeof cell === "object" && !isValidElement(cell) && "text" in (cell as object)) {
                  const o = cell as { text: string; tone?: Tone };
                  content = o.text;
                  if (o.tone) toneCls = ` g-tone-${o.tone}`;
                }
                const cls = `${colAlign[c]}${c === 0 ? " label" : ""}${emphasis === c ? " emph" : ""}${toneCls}`;
                return <td key={c} className={cls}>{content}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------- properties */

export function Properties({ items }: { items: readonly { label: string; value: ReactNode }[] }) {
  if (!items.length) return null;
  return (
    <dl className="g-props">
      {items.map((it, i) => (
        <div className="g-props-row" key={i}>
          <dt>{it.label}</dt>
          <dd>{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------------- page */

export function Page({ title, summary, width, children }: {
  title: string; summary?: string; width?: "column" | "wide" | "full"; children?: ReactNode;
}) {
  useEffect(() => { document.title = title; }, [title]);
  return (
    <main className={`g-page w-${width ?? "column"}`}>
      <h1 className="g-page-title">{title}</h1>
      {summary ? <p className="g-page-summary">{summary}</p> : null}
      <div className="g-page-body">{children}</div>
    </main>
  );
}

/* ---------------------------------------------------------------- section */

const Chevron = ({ open }: { open: boolean }) => (
  <svg className={`g-chev ${open ? "open" : ""}`} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" /></svg>
);

export function Section({ heading, id, caption, actions, collapsible, defaultOpen, children }: {
  heading?: string; id?: string; caption?: string; actions?: ReactNode; collapsible?: boolean; defaultOpen?: boolean; children?: ReactNode;
}) {
  const [open, setOpen] = useState<boolean>(collapsible ? !!defaultOpen : true);
  const isOpen = collapsible && heading ? open : true;
  // A caption sits under the first figure (a Table or LineChart) among the blocks;
  // with no figure it is the heading's subtitle.
  let figureAt = -1;
  const kids = Children.toArray(children);
  if (caption) {
    figureAt = kids.findIndex((k) => isValidElement(k) && (k.type === Table || k.type === LineChart));
  }
  const body: ReactNode[] = [];
  kids.forEach((k, i) => {
    if (i === figureAt && isValidElement(k)) {
      if (k.type === LineChart) {
        body.push(cloneElement(k as ReactElement<{ caption?: string }>, { caption }));
      } else {
        body.push(
          <div key={`fig-${i}`}>
            {k}
            <p className="g-section-fig-caption">{caption}</p>
          </div>,
        );
      }
    } else body.push(k);
  });
  const subtitle = caption && figureAt < 0;
  return (
    <section className="g-section" id={id}>
      {heading || actions ? (
        <div className="g-section-head">
          {collapsible && heading ? (
            <button type="button" className="g-section-toggle" aria-expanded={isOpen} onClick={() => setOpen(!open)}>
              <Chevron open={isOpen} /> <h2 className="g-section-title" style={{ margin: 0 }}>{heading}</h2>
            </button>
          ) : heading ? <h2 className="g-section-title">{heading}</h2> : <span />}
          {actions ? <div>{actions}</div> : null}
        </div>
      ) : null}
      {subtitle && isOpen ? <p className="g-section-caption">{caption}</p> : null}
      {isOpen ? <div className="g-section-body">{body}</div> : null}
    </section>
  );
}

/* -------------------------------------------------------------- LineChart */

// Fixed ink for SVG text (theme colours do not paint reliably in SVG on iOS viewers).
const SVG_INK = "#6E6E6E";
const GRID = "#1414141A";

export function LineChart({ points, ceiling, floor, unit, format, lines, secondary, labels, legend, caption }: {
  points: readonly { label: string; value: number }[];
  ceiling: number;
  floor?: number;
  unit?: string;
  format?: (value: number) => string;
  lines?: readonly { label: string; values: readonly number[] }[];
  secondary?: { label: string; values: readonly number[] };
  labels?: readonly [string, string?];
  annotations?: readonly { at: number | "zero"; label: string; line?: number; value?: number }[];
  legend?: boolean;
  caption?: string;
}) {
  const wrap = useRef<HTMLDivElement | null>(null);
  const [w, setW] = useState<number>(0);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const measure = () => setW(Math.floor(el.getBoundingClientRect().width));
    measure();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  if (!points.length) return null;

  const series: { name: string; values: number[] }[] = [
    { name: labels?.[0] ?? "", values: points.map((p) => p.value) },
    ...(lines ?? []).map((l) => ({ name: l.label, values: [...l.values] })),
  ];
  const all = series.flatMap((s) => s.values).concat(secondary ? [...secondary.values] : []).filter((v) => Number.isFinite(v));
  const lowest = all.length ? Math.min(...all) : 0;
  const lo = Math.min(Number.isFinite(floor as number) ? (floor as number) : 0, lowest);
  const hi = Number.isFinite(ceiling) ? ceiling : Math.max(...all, 1);
  const fmt = (v: number) => (format ? format(v) : `${Number.isInteger(v) ? v : v.toFixed(1)}${unit ?? ""}`);
  const ticks = lo < 0 && hi > 0 ? [lo, 0, hi / 2, hi] : [lo, (lo + hi) / 2, hi];
  const gutter = Math.max(...ticks.map((t) => fmt(t).length)) * 6.6 + 10;
  const H = 168, top = 8, bottom = 22;
  const plotH = H - top - bottom;
  const plotW = Math.max(40, w - 40 - gutter); // card padding 20+20
  const x = (i: number) => gutter + (points.length === 1 ? plotW / 2 : (i * plotW) / (points.length - 1));
  const y = (v: number) => top + plotH - ((v - lo) / (hi - lo || 1)) * plotH;
  const colors = theme.dataviz.categorical;
  const colorOf = (i: number) => (i < colors.length ? colors[i] : theme.dataviz.other);
  const path = (vals: readonly number[]) => {
    let d = "", pen = false;
    vals.forEach((v, i) => {
      if (!Number.isFinite(v)) { pen = false; return; }
      d += `${pen ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`;
      pen = true;
    });
    return d;
  };
  // x labels: at most what fits, first and last always
  const labeled = points.map((p, i) => ({ i, t: p.label })).filter((p) => p.t !== "");
  const maxLen = Math.max(1, ...labeled.map((p) => p.t.length));
  const room = Math.max(2, Math.floor(plotW / (maxLen * 6.4 + 14)));
  let shown = labeled;
  if (labeled.length > room) {
    const stride = Math.ceil(labeled.length / room);
    shown = labeled.filter((_, k) => k % stride === 0 || k === labeled.length - 1);
    if (shown.length > 2) {
      const last = shown[shown.length - 1], prev = shown[shown.length - 2];
      if (x(last.i) - x(prev.i) < maxLen * 6.4 + 10) shown = shown.filter((p) => p !== prev);
    }
  }
  const legendItems = [
    ...series.map((s, i) => ({ name: s.name, color: colorOf(i) })),
    ...(secondary ? [{ name: secondary.label, color: theme.dataviz.other }] : []),
  ].filter((s) => s.name);
  const showLegend = legend !== false && legendItems.length > 0 && (labels !== undefined || (lines?.length ?? 0) > 0);
  const firstPath = path(series[0].values);
  const firstDef = series[0].values.every((v) => Number.isFinite(v));
  return (
    <div className="g-chart" ref={wrap}>
      {showLegend ? (
        <div className="g-chart-legend">
          {legendItems.map((l, i) => <span key={i}><i style={{ background: l.color }} />{l.name}</span>)}
        </div>
      ) : null}
      {w > 0 ? (
        <svg width={w - 40 > 0 ? w - 40 : 0} height={H} role="img" aria-label="Line chart">
          {ticks.map((t, i) => (
            <g key={i}>
              <line x1={gutter} x2={gutter + plotW} y1={y(t)} y2={y(t)} stroke={GRID} strokeWidth={1} />
              <text x={gutter - 8} y={y(t) + 4} textAnchor="end" fontSize={11} fill={SVG_INK}>{fmt(t)}</text>
            </g>
          ))}
          {firstDef && points.length > 1 ? (
            <path d={`${firstPath}L${x(points.length - 1).toFixed(1)} ${y(lo)}L${x(0).toFixed(1)} ${y(lo)}Z`} fill={colorOf(0)} fillOpacity={0.16} stroke="none" />
          ) : null}
          {secondary ? <path d={path(secondary.values)} fill="none" stroke={theme.dataviz.other} strokeWidth={1.5} strokeDasharray="4 4" /> : null}
          {series.map((s, i) => <path key={i} d={path(s.values)} fill="none" stroke={colorOf(i)} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />)}
          {series.map((s, si) => points.length <= 1 || (si === 0 && points.length < 3)
            ? s.values.map((v, i) => Number.isFinite(v) ? <circle key={`${si}-${i}`} cx={x(i)} cy={y(v)} r={3} fill={colorOf(si)} /> : null)
            : null)}
          {shown.map((p, k) => {
            const isLast = k === shown.length - 1 && shown.length > 1;
            const isFirst = k === 0;
            return (
              <text key={p.i} x={x(p.i)} y={H - 6} textAnchor={isLast ? "end" : isFirst && gutter < 24 ? "start" : "middle"} fontSize={11} fill={SVG_INK}>{p.t}</text>
            );
          })}
        </svg>
      ) : <div style={{ height: H }} />}
      {caption ? <p className="g-chart-caption">{caption}</p> : null}
    </div>
  );
}
