// Survival Receipt Card Generator (Canvas 2D PNG)
export function renderSurvivalReceipt(canvas, data) {
  const ctx = canvas.getContext("2d");
  const W = 1200;
  const H = 630;
  canvas.width = W;
  canvas.height = H;

  // Dark industrial terminal background
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#070b10");
  grad.addColorStop(1, "#101a28");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle tactical grid
  ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 48) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 0; y < H; y += 48) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Outer border
  ctx.strokeStyle = "#22c55e";
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  // Header badge
  ctx.fillStyle = "rgba(34, 197, 94, 0.16)";
  ctx.fillRect(56, 54, 410, 38);
  ctx.strokeStyle = "rgba(34, 197, 94, 0.55)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(56, 54, 410, 38);
  ctx.fillStyle = "#4ade80";
  ctx.font = "700 18px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("MARGINSHIELD // SURVIVAL PROOF", 74, 79);

  // Timestamp top right
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 16px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "right";
  ctx.fillText(data.timestamp || new Date().toISOString().slice(0, 19).replace("T", " ") + " UTC", W - 56, 78);
  ctx.textAlign = "left";

  // Main Headline
  ctx.fillStyle = "#f8fafc";
  ctx.font = "800 50px system-ui, -apple-system, Segoe UI, sans-serif";
  ctx.fillText(`SURVIVED ${data.liqBufferPct}% FROM LIQUIDATION`, 56, 178);

  // Route subline
  ctx.fillStyle = "#38bdf8";
  ctx.font = "700 28px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(`${data.fromChainName} → ${data.toVenue}  |  ${data.durationSec}s TELEPORT`, 56, 232);

  // 3 KPI boxes
  const boxes = [
    { label: "MARGIN TELEPORTED", value: `$${data.amountUsd}`, color: "#4ade80" },
    { label: "EXECUTION SPEED", value: `${data.durationSec} sec`, color: "#38bdf8" },
    { label: "ROUTE & FEE", value: `${data.tool} · 0.30%`, color: "#e2e8f0" }
  ];
  boxes.forEach((b, i) => {
    const bx = 56 + i * 368;
    const by = 286;
    ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
    ctx.fillRect(bx, by, 344, 150);
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx, by, 344, 150);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "700 15px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(b.label, bx + 22, by + 42);

    ctx.fillStyle = b.color;
    ctx.font = "800 26px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(b.value, bx + 22, by + 104, 300);
  });

  // Footer
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "600 18px system-ui, -apple-system, sans-serif";
  ctx.fillText("Zero-custody, MIT-licensed emergency safety infrastructure (LI.FI Intents)", 56, 515);

  ctx.fillStyle = "#64748b";
  ctx.font = "600 16px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("Keep the Safety Net Open · Non-custodial · Unsigned Tx Only · No Private Keys", 56, 555);
}

export function buildShareText(data) {
  return `Survived ${data.liqBufferPct}% from liquidation — emergency margin teleport of $${data.amountUsd} (${data.fromChainName} → ${data.toVenue}) in ${data.durationSec}s via MarginShield (zero-custody MIT open-source safety net, LI.FI 0.30% transparent routing).`;
}
