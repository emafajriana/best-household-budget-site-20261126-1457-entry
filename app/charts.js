// charts.js — small SVG charts drawn by hand. No library, no network.
// All charts are plain inline SVG so they render identically offline.

export function donutChart(slices, size) {
  // slices: [{ label, value, color }]. Values are cents; zero slices skipped.
  const total = slices.reduce((s, x) => s + x.value, 0);
  const r = size / 2 - 8;
  const cx = size / 2;
  const cy = size / 2;
  if (total <= 0) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size +
      '" role="img" aria-label="No spending yet"><circle cx="' + cx + '" cy="' + cy +
      '" r="' + r + '" fill="none" stroke="#e9e4d4" stroke-width="26"/></svg>';
  }
  let angle = -Math.PI / 2;
  let paths = '';
  for (const s of slices) {
    if (s.value <= 0) continue;
    const frac = s.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    paths += '<path d="M ' + x0.toFixed(1) + ' ' + y0.toFixed(1) +
      ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
      '" fill="none" stroke="' + s.color + '" stroke-width="26"><title>' +
      s.label + ': ' + Math.round(frac * 100) + '%</title></path>';
    angle = a1;
  }
  const center = '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" ' +
    'font-size="13" fill="#5b6b62">Spent</text>' +
    '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="16" ' +
    'font-weight="700" fill="#22302a">$' + (total / 100).toLocaleString('en-US') + '</text>';
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size +
    '" role="img" aria-label="Spending by category">' + paths + center + '</svg>';
}

export function verticalBars(values, opts) {
  // values: [{ label, value }] in cents. Draws plain bars with a baseline.
  const width = opts.width || 560;
  const height = opts.height || 190;
  const padBottom = 24;
  const padTop = 14;
  const max = Math.max.apply(null, values.map((v) => v.value).concat([1]));
  const innerH = height - padTop - padBottom;
  const slot = width / values.length;
  const barW = Math.min(44, slot * 0.55);
  let out = '<svg width="100%" viewBox="0 0 ' + width + ' ' + height +
    '" role="img" aria-label="Monthly comparison" style="display:block">';
  out += '<line x1="0" y1="' + (height - padBottom) + '" x2="' + width + '" y2="' +
    (height - padBottom) + '" stroke="#e3ddcc" stroke-width="1"/>';
  values.forEach((v, i) => {
    const h = Math.max(2, Math.round((v.value / max) * innerH));
    const x = Math.round(i * slot + (slot - barW) / 2);
    const y = height - padBottom - h;
    const label = '$' + Math.round(v.value / 100).toLocaleString('en-US');
    out += '<rect x="' + x + '" y="' + y + '" width="' + barW + '" height="' + h +
      '" rx="4" fill="' + (v.color || '#176b4c') + '"><title>' + v.label + ': ' + label + '</title></rect>';
    out += '<text x="' + (x + barW / 2) + '" y="' + (y - 4) + '" text-anchor="middle" font-size="11" fill="#22302a">' + label + '</text>';
    out += '<text x="' + (x + barW / 2) + '" y="' + (height - 8) + '" text-anchor="middle" font-size="11" fill="#5b6b62">' + v.label + '</text>';
  });
  out += '</svg>';
  return out;
}
