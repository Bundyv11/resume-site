/*
  The fault-current slider on the TCC chart: move the current, read when the fuse and the relay trip.
  Works without motion too; without JavaScript the chart shows only the two curves.
*/
import { RELAY, FUSE, X, Y, FAULT } from '../data/tcc';

const clampT = (t: number) => Math.max(0.01, Math.min(100, t));

export function startTcc(scope: ParentNode = document) {
  for (const fig of scope.querySelectorAll<HTMLElement>('.fig-tcc[data-live]')) {
    const ctl = fig.querySelector<HTMLElement>('.tcc-ctl');
    const input = fig.querySelector<HTMLInputElement>('input[type=range]');
    const out = fig.querySelector<HTMLOutputElement>('output');
    const line = fig.querySelector<SVGPathElement>('.live-i');
    const dots = [...fig.querySelectorAll<SVGCircleElement>('.tcc-dot')];
    if (!ctl || !input || !out || !line) continue;
    const ds = input.dataset;
    const fmt = (t: number) => (t < 0.01 ? ds.below! : `${t < 1 ? t.toFixed(2) : t.toFixed(1)} ${ds.s}`);

    const update = () => {
      const i = FAULT.min * Math.pow(FAULT.max / FAULT.min, +input.value / 1000);
      const tf = FUSE.t(i), tr = RELAY.t(i);
      const x = X(i).toFixed(1);
      line.setAttribute('d', `M${x} 28V250`);
      for (const dot of dots) {
        const t = dot.dataset.curve === 'fuse' ? tf : tr;
        dot.setAttribute('cx', x);
        dot.setAttribute('cy', Y(clampT(t)).toFixed(1));
      }
      out.textContent = `${ds.fuse} ${fmt(tf)} · ${ds.relay} ${fmt(tr)} · ${ds.margin} ${fmt(tr - tf)}`;
    };
    input.addEventListener('input', update);
    ctl.hidden = false;
    fig.classList.add('is-live');
    update();
  }
}
