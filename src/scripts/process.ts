/**
 * Werkwijze: tekent een bliksempad (recht – knik – recht) tussen de genummerde knooppunten.
 * Werkt zowel verticaal (mobiel) als horizontaal (desktop) en wordt bij elke resize opnieuw
 * opgebouwd. Posities via offsetLeft/Top zodat in-animaties (transforms) het pad niet verschuiven.
 */
export type ProcessApi = { setProgress: (p: number) => void };

export function initProcess(): ProcessApi | null {
  const flow = document.querySelector<HTMLElement>('[data-process]');
  if (!flow) return null;
  const svg = flow.querySelector<SVGSVGElement>('[data-process-svg]');
  const base = flow.querySelector<SVGPathElement>('[data-process-base]');
  const live = flow.querySelector<SVGPathElement>('[data-process-path]');
  const spark = flow.querySelector<SVGGElement>('[data-process-spark]');
  const glow = flow.querySelector<SVGPathElement>('[data-process-glow]');
  if (!svg || !base || !live || !spark) return null;
  const steps = [...flow.querySelectorAll<HTMLElement>('[data-step]')];
  const nodes = steps.map((s) => s.querySelector<HTMLElement>('[data-node]')!);

  let total = 0;
  let stops: number[] = [];
  let progress = 0;

  const centre = (el: HTMLElement): [number, number] => {
    let x = el.offsetWidth / 2;
    let y = el.offsetHeight / 2;
    let n: HTMLElement | null = el;
    while (n && n !== flow) {
      x += n.offsetLeft;
      y += n.offsetTop;
      n = n.offsetParent as HTMLElement | null;
    }
    return [x, y];
  };

  const build = () => {
    const pts = nodes.map(centre);
    if (pts.length < 2) return;
    const poly: [number, number][] = [pts[0]];
    const cum: number[] = [0];
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i];
      const [bx, by] = pts[i + 1];
      const len = Math.hypot(bx - ax, by - ay);
      const dx = (bx - ax) / len;
      const dy = (by - ay) / len;
      // knik loodrecht op de lijn: een kleine bliksemschicht tussen elk paar stappen
      const w = Math.min(14, Math.max(8, len * 0.05));
      const dir = i % 2 ? -1 : 1;
      const m1 = len * 0.47;
      const m2 = len * 0.53;
      poly.push(
        [ax + dx * m1 - dy * w * dir, ay + dy * m1 + dx * w * dir],
        [ax + dx * m2 + dy * w * dir, ay + dy * m2 - dx * w * dir],
        [bx, by],
      );
    }
    let len = 0;
    for (let i = 1; i < poly.length; i++) {
      len += Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]);
      if (i % 3 === 0) cum.push(len);
    }
    total = len;
    stops = cum.map((c) => c / total);
    const d = 'M' + poly.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
    svg.setAttribute('viewBox', `0 0 ${flow.offsetWidth} ${flow.offsetHeight}`);
    base.setAttribute('d', d);
    live.setAttribute('d', d);
    live.style.strokeDasharray = `${total}`;
    if (glow) {
      glow.setAttribute('d', d);
      glow.style.strokeDasharray = `${total}`;
    }
    setProgress(progress);
  };

  const setProgress = (p: number) => {
    progress = Math.min(1, Math.max(0, p));
    if (!total) return;
    live.style.strokeDashoffset = `${total * (1 - progress)}`;
    if (glow) glow.style.strokeDashoffset = live.style.strokeDashoffset;
    const pt = live.getPointAtLength(total * progress);
    spark.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
    spark.style.opacity = progress > 0.001 && progress < 0.999 ? '1' : '0';
    steps.forEach((s, i) => s.classList.toggle('is-active', progress >= stops[i] - 0.005));
  };

  build();
  new ResizeObserver(() => build()).observe(flow);
  return { setProgress };
}
