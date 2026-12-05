/**
 * Werkwijze: tekent een bliksempad (schuin – horizontale knik – schuin) tussen de knooppunten
 * van de stappen. Wordt bij elke resize opnieuw opgebouwd zodat het pad altijd klopt.
 */
export type ProcessApi = { setProgress: (p: number) => void };

export function initProcess(): ProcessApi | null {
  const flow = document.querySelector<HTMLElement>('[data-process]');
  if (!flow) return null;
  const svg = flow.querySelector<SVGSVGElement>('[data-process-svg]')!;
  const base = flow.querySelector<SVGPathElement>('[data-process-base]')!;
  const live = flow.querySelector<SVGPathElement>('[data-process-path]')!;
  const spark = flow.querySelector<SVGGElement>('[data-process-spark]')!;
  const steps = [...flow.querySelectorAll<HTMLElement>('[data-step]')];
  const nodes = steps.map((s) => s.querySelector<HTMLElement>('[data-node]')!);

  let total = 0;
  let stops: number[] = [];
  let progress = 0;

  const build = () => {
    const fr = flow.getBoundingClientRect();
    const pts = nodes.map((n) => {
      const r = n.getBoundingClientRect();
      return [r.left + r.width / 2 - fr.left, r.top + r.height / 2 - fr.top] as [number, number];
    });
    if (pts.length < 2) return;
    const w = fr.width > 900 ? 26 : 9;
    const poly: [number, number][] = [pts[0]];
    const cum: number[] = [0];
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i];
      const [bx, by] = pts[i + 1];
      const mx = ax + (bx - ax) * 0.5;
      const my = ay + (by - ay) * 0.52;
      const dir = i % 2 ? -1 : 1;
      poly.push([mx + w * dir, my], [mx - w * dir, my + 4], [bx, by]);
    }
    let len = 0;
    for (let i = 1; i < poly.length; i++) {
      len += Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]);
      if (i % 3 === 0) cum.push(len);
    }
    total = len;
    stops = cum.map((c) => c / total);
    const d = 'M' + poly.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
    svg.setAttribute('viewBox', `0 0 ${fr.width.toFixed(1)} ${fr.height.toFixed(1)}`);
    base.setAttribute('d', d);
    live.setAttribute('d', d);
    live.style.strokeDasharray = `${total}`;
    setProgress(progress);
  };

  const setProgress = (p: number) => {
    progress = Math.min(1, Math.max(0, p));
    if (!total) return;
    live.style.strokeDashoffset = `${total * (1 - progress)}`;
    const pt = live.getPointAtLength(total * progress);
    spark.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
    spark.style.opacity = progress > 0.001 && progress < 0.999 ? '1' : '0';
    steps.forEach((s, i) => s.classList.toggle('is-active', progress >= stops[i] - 0.005));
  };

  build();
  new ResizeObserver(() => build()).observe(flow);
  return { setProgress };
}
