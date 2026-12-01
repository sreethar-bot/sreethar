export function downloadCertificatePng(params: {
  studentName: string;
  completionDate: string;
  totalStars: number;
  maxStars: number;
  bestAccuracy: number;
  bestWpm: number;
}): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1120;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background deep midnight gradient
  const bg = ctx.createLinearGradient(0, 0, 1600, 1120);
  bg.addColorStop(0, '#0B0718');
  bg.addColorStop(0.5, '#131636');
  bg.addColorStop(1, '#0C0A20');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1600, 1120);

  // Ambient soft glows
  const glowLeft = ctx.createRadialGradient(260, 220, 40, 260, 220, 480);
  glowLeft.addColorStop(0, 'rgba(139, 92, 246, 0.22)');
  glowLeft.addColorStop(1, 'rgba(139, 92, 246, 0)');
  ctx.fillStyle = glowLeft;
  ctx.fillRect(0, 0, 1600, 1120);

  const glowRight = ctx.createRadialGradient(1340, 900, 40, 1340, 900, 480);
  glowRight.addColorStop(0, 'rgba(34, 211, 238, 0.18)');
  glowRight.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.fillStyle = glowRight;
  ctx.fillRect(0, 0, 1600, 1120);

  // Outer gold & lavender frame
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.6)';
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 56, 1488, 1008);

  ctx.strokeStyle = 'rgba(196, 181, 253, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(76, 76, 1448, 968);

  // Header brand
  ctx.textAlign = 'center';
  ctx.fillStyle = '#22D3EE';
  ctx.font = '600 26px "Outfit", sans-serif';
  ctx.fillText('TYPENOVA TYPING INSTITUTE', 800, 170);

  // Certificate Title
  ctx.fillStyle = '#F8FAFC';
  ctx.font = '700 64px "Outfit", sans-serif';
  ctx.fillText('Certificate of Completion', 800, 260);

  // Divider line
  const lineGrad = ctx.createLinearGradient(500, 295, 1100, 295);
  lineGrad.addColorStop(0, 'rgba(139, 92, 246, 0)');
  lineGrad.addColorStop(0.5, '#FACC15');
  lineGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(460, 298);
  ctx.lineTo(1140, 298);
  ctx.stroke();

  // Presented to
  ctx.fillStyle = '#C4B5FD';
  ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('THIS CERTIFICATE IS PROUDLY PRESENTED TO', 800, 380);

  // Student Full Name
  ctx.fillStyle = '#FACC15';
  ctx.font = '700 72px "Outfit", sans-serif';
  ctx.fillText(params.studentName, 800, 480);

  // Statement
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '500 30px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    'Successfully completed the TypeNova Complete Laptop Keyboard Typing Course.',
    800,
    575
  );

  ctx.fillStyle = '#94A3B8';
  ctx.font = '400 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(
    'Completed all 15 structured classes covering Home Row, Full Alphabet, Numbers, Symbols & Timed Challenges.',
    800,
    626
  );

  // Metrics boxes
  const metrics = [
    { label: 'CLASSES COMPLETED', value: '15 / 15' },
    { label: 'STARS EARNED', value: `${params.totalStars} / ${params.maxStars}` },
    { label: 'BEST ACCURACY', value: `${params.bestAccuracy}%` },
    { label: 'BEST SPEED', value: `${params.bestWpm} WPM` },
  ];

  const startX = 220;
  const boxW = 260;
  const gap = 40;
  metrics.forEach((m, i) => {
    const x = startX + i * (boxW + gap);
    const y = 700;
    ctx.fillStyle = 'rgba(24, 18, 52, 0.85)';
    ctx.strokeStyle = 'rgba(196, 181, 253, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, boxW, 130, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#A78BFA';
    ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(m.label, x + boxW / 2, y + 48);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = '700 34px "JetBrains Mono", monospace';
    ctx.fillText(m.value, x + boxW / 2, y + 96);
  });

  // Footer signatures
  ctx.textAlign = 'left';
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('COMPLETION DATE', 160, 945);
  ctx.fillStyle = '#F8FAFC';
  ctx.font = '600 26px "Outfit", sans-serif';
  ctx.fillText(params.completionDate, 160, 985);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CERTIFIED BY', 1440, 945);
  ctx.fillStyle = '#22D3EE';
  ctx.font = '700 28px "Outfit", sans-serif';
  ctx.fillText('TypeNova Academy', 1440, 985);

  // Trigger download
  const link = document.createElement('a');
  const safeName = params.studentName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  link.download = `TypeNova-Certificate-${safeName || 'graduate'}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
