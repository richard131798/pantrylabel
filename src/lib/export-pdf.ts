// jsPDF is dynamically imported on export click to keep Studio initial JS ultra-lightweight!

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadSvgFile(svgString: string, filename: string) {
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  triggerDownload(blob, filename.endsWith('.svg') ? filename : `${filename}.svg`);
}

async function svgToPngDataUrl(svgString: string, widthPx: number, heightPx: number, scale = 4): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(widthPx * scale);
        canvas.height = Math.round(heightPx * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas 2D context unavailable');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        URL.revokeObjectURL(url);
        resolve(dataUrl);
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

export async function downloadPngFile(svgString: string, widthPx: number, heightPx: number, filename: string) {
  const dataUrl = await svgToPngDataUrl(svgString, widthPx, heightPx, 4);
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  triggerDownload(blob, filename.endsWith('.png') ? filename : `${filename}.png`);
}

/**
 * Single Print-Ready 300 DPI PDF sized to exact physical inches
 * Ideal for direct thermal printers (Munbyn / Rollo / Brother 2x3, 2x4, 3x4) or standalone nutrition panels
 */
export async function downloadSingleThermalPdf(opts: {
  svgString: string;
  svgWidth: number;
  svgHeight: number;
  widthIn: number;
  heightIn: number;
  filename: string;
}) {
  const { jsPDF } = await import('jspdf');
  const png = await svgToPngDataUrl(opts.svgString, opts.svgWidth, opts.svgHeight, 4);
  const orientation = opts.widthIn >= opts.heightIn ? 'landscape' : 'portrait';
  const doc = new jsPDF({
    orientation,
    unit: 'in',
    format: [opts.widthIn, opts.heightIn],
    compress: true,
  });
  doc.addImage(png, 'PNG', 0, 0, opts.widthIn, opts.heightIn, undefined, 'FAST');
  doc.save(opts.filename.endsWith('.pdf') ? opts.filename : `${opts.filename}.pdf`);
}

export type AveryTemplateId = 'avery-5163' | 'avery-5164' | 'avery-22822' | 'avery-22807';

const AVERY_SPECS: Record<
  AveryTemplateId,
  {
    name: string;
    cols: number;
    rows: number;
    labelW: number;
    labelH: number;
    marginLeft: number;
    marginTop: number;
    gapX: number;
    gapY: number;
    round?: boolean;
  }
> = {
  // Avery 5163 / 8163: 2" x 4", 10 per US Letter sheet
  'avery-5163': {
    name: 'Avery 5163 (2"×4", 10-up)',
    cols: 2,
    rows: 5,
    labelW: 4.0,
    labelH: 2.0,
    marginLeft: 0.16,
    marginTop: 0.5,
    gapX: 0.18,
    gapY: 0.0,
  },
  // Avery 5164 / 8164: 3-1/3" x 4", 6 per US Letter sheet
  'avery-5164': {
    name: 'Avery 5164 (3⅓"×4", 6-up)',
    cols: 2,
    rows: 3,
    labelW: 4.0,
    labelH: 3.33,
    marginLeft: 0.16,
    marginTop: 0.5,
    gapX: 0.18,
    gapY: 0.0,
  },
  // Avery 22822 / 2x3: 2" x 3", 8 per US Letter sheet
  'avery-22822': {
    name: 'Avery 22822 (2"×3", 8-up)',
    cols: 2,
    rows: 4,
    labelW: 3.0,
    labelH: 2.0,
    marginLeft: 1.0,
    marginTop: 1.0,
    gapX: 0.5,
    gapY: 0.33,
  },
  // Avery 22807 / 22817: 2" Round Jar Lid Labels, 12 per US Letter sheet (3x4)
  'avery-22807': {
    name: 'Avery 22807 (2" Round, 12-up)',
    cols: 3,
    rows: 4,
    labelW: 2.0,
    labelH: 2.0,
    marginLeft: 0.625,
    marginTop: 0.625,
    gapX: 0.625,
    gapY: 0.583,
    round: true,
  },
};

/**
 * Multi-Up US Letter (8.5" x 11") Avery Label Sheet PDF
 */
export async function downloadAverySheetPdf(opts: {
  template: AveryTemplateId;
  svgString: string;
  svgWidth: number;
  svgHeight: number;
  filename: string;
  calibrationBorders?: boolean;
}) {
  const spec = AVERY_SPECS[opts.template];
  const { jsPDF } = await import('jspdf');
  const png = await svgToPngDataUrl(opts.svgString, opts.svgWidth, opts.svgHeight, 4);
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'in',
    format: 'letter',
    compress: true,
  });

  const innerW = spec.round ? spec.labelW * 0.86 : spec.labelW;
  const innerH = spec.round ? spec.labelH * 0.86 : spec.labelH;
  const aspect = opts.svgWidth / opts.svgHeight;
  let drawW = innerW;
  let drawH = innerH;
  if (drawW / drawH > aspect) {
    drawW = drawH * aspect;
  } else {
    drawH = drawW / aspect;
  }
  const padX = (spec.labelW - drawW) / 2;
  const padY = (spec.labelH - drawH) / 2;

  for (let r = 0; r < spec.rows; r++) {
    for (let c = 0; c < spec.cols; c++) {
      const cellX = spec.marginLeft + c * (spec.labelW + spec.gapX);
      const cellY = spec.marginTop + r * (spec.labelH + spec.gapY);
      if (opts.calibrationBorders) {
        doc.setDrawColor(160, 160, 160);
        doc.setLineWidth(0.008);
        if (spec.round) {
          doc.circle(cellX + spec.labelW / 2, cellY + spec.labelH / 2, spec.labelW / 2, 'S');
        } else {
          doc.rect(cellX, cellY, spec.labelW, spec.labelH, 'S');
        }
      }
      doc.addImage(png, 'PNG', cellX + padX, cellY + padY, drawW, drawH, undefined, 'FAST');
    }
  }

  doc.save(opts.filename.endsWith('.pdf') ? opts.filename : `${opts.filename}.pdf`);
}
