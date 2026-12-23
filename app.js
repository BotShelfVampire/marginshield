const escapeHtml = (v) => String(v ?? "").replace(/[&<>"'\`]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "\`": "&#96;" }[c]));
import { MARGINSHIELD_CONFIG } from "./config.js";
import { buildTeleportQuoteUrl, compareFastestAndCheapest, formatBaseUnits, getFeeReceiverForChain, toBaseUnits } from "./lifi.js";
import { buildShareText, renderSurvivalReceipt } from "./receipt.js";

const I18N = {
  en: {
    brandSub: "Anti-Liquidation Margin Teleport",
    zeroCustody: "Zero-Custody · Unsigned Tx Only",
    heroKicker: "OPEN ON-CHAIN SAFETY NET · PERP EMERGENCY PLUMBING",
    heroTitle: "Teleport Idle USDC Before Liquidation Hits.",
    heroLead: MARGINSHIELD_CONFIG.taglineEn,
    m1Label: "Fastest Intent Corridor",
    m2Label: "Transparent Router Fee",
    m3Label: "Bot Automation Ready",
    tpTitle: "Emergency Margin Teleport (Fastest vs Cheapest Comparator)",
    tpSub: "Compare LI.FI FASTEST (Intents) vs CHEAPEST routes side-by-side. Prepare an unsigned transaction or hand off to your browser wallet—never paste a private key.",
    srcChainLbl: "Idle Collateral Source Chain",
    srcTokenLbl: "Source Token",
    dstVenueLbl: "Target Perp Venue / Margin Chain",
    amountLbl: "Emergency Amount (USD / Token Units)",
    liqPctLbl: "Distance to Liquidation (%) — for Survival Card",
    walletLbl: "Your Public Wallet Address (Never a Private Key)",
    feeTitle: "Transparent Fee Disclosure:",
    feeBody: "MarginShield attaches a 0.30% (0.003) LI.FI distributionFee settled atomically in the same transaction (plus standard LI.FI / bridge / gas costs). Non-custodial, zero private key input.",
    btnCompare: "Compare Live FASTEST vs CHEAPEST",
    btnSim: "Run Offline Survival Simulation",
    rcTitle: "Survival Proof Receipt Card (Canvas PNG)",
    rcSub: "Generate a verifiable-style survival card after simulating or executing a teleport. Download PNG, copy summary, or share to X.",
    btnDownload: "Download Survival PNG",
    btnCopy: "Copy Survival Summary",
    btnShareX: "Share on X",
    mcpTitle: "AI Trading Bot MCP Server (mcp/server.mjs)",
    mcpSub: "Attach MarginShield to autonomous perp bots so they can quote and build unsigned emergency margin teleports when maintenance margin drops.",
    pgKicker: "PUBLIC GOODS INFRASTRUCTURE · SAVE-TO-TIP",
    pgTitle: "Keep the Safety Net Open",
    pgDesc: "Zero-custody, MIT-licensed emergency safety infrastructure that prevents avoidable liquidations and stranded cross-chain funds. If MarginShield saved your position, you can voluntarily support open-source maintenance on any of 10 chains."
  },
  jp: {
    brandSub: "強制ロスカット回避・緊急証拠金ワープ",
    zeroCustody: "完全非カストディアル・未署名Txのみ",
    heroKicker: "公共オンチェーン安全網 · Perp緊急配管",
    heroTitle: "強制清算の直前に、待機USDCを最速ワープ。",
    heroLead: MARGINSHIELD_CONFIG.taglineJp,
    m1Label: "最速インテント経路",
    m2Label: "透明開示ルーター手数料",
    m3Label: "自動売買ボット対応",
    tpTitle: "緊急証拠金ワープ（最速 vs 最安ルート同時比較）",
    tpSub: "LI.FIのFASTEST（Intents）とCHEAPESTを並列比較し、未署名Txまたはブラウザウォレット実行を準備します。秘密鍵入力は一切なし。",
    srcChainLbl: "待機資金の元チェーン",
    srcTokenLbl: "元トークン",
    dstVenueLbl: "補充先Perp取引所・チェーン",
    amountLbl: "緊急補充額（USD / トークン数量）",
    liqPctLbl: "清算までの残り幅（%）— 生存カード用",
    walletLbl: "公開ウォレットアドレス（秘密鍵は絶対に入力しないこと）",
    feeTitle: "手数料の完全透明開示：",
    feeBody: "MarginShieldはLI.FI公式 distributionFees（0.30% / 0.003）を同一Tx内で原子的に処理します（別途LI.FI標準料・ブリッジ・ガス代）。秘密鍵預かりゼロ。",
    btnCompare: "LI.FI 最速 vs 最安リアルタイム比較",
    btnSim: "オフライン生存シミュレーション実行",
    rcTitle: "生存証明レシートカード（Canvas PNG生成）",
    rcSub: "シミュレーションまたは実行後に無骨な生存証明PNGを生成。ダウンロード・テキストコピー・X共有がワンクリック。",
    btnDownload: "生存証明PNGをダウンロード",
    btnCopy: "生存サマリーをコピー",
    btnShareX: "Xで共有",
    mcpTitle: "AIトレードボット向けMCPサーバー（mcp/server.mjs）",
    mcpSub: "証拠金維持率低下時にAIボットから quote_margin_teleport / build_unsigned_teleport_tx を呼び出せます（未署名Tx返却の安全設計）。",
    pgKicker: "公共財インフラ · SAVE-TO-TIP",
    pgTitle: "Keep the Safety Net Open（公共安全網をオープンに保つ）",
    pgDesc: "非カストディアル・MITライセンスの緊急安全インフラです。強制清算の回避に役立った場合、10チェーンいずれかから任意で開発維持を応援できます（返礼・保証なし）。"
  }
};

let currentLang = "en";
let latestReceiptData = {
  liqBufferPct: "1.4",
  fromChainName: "Base",
  toVenue: "HyperEVM USDC",
  amountUsd: "14,200",
  durationSec: 11,
  tool: "LI.FI Intents"
};

function applyI18n() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang === "jp" ? "ja" : "en";
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const k = el.getAttribute("data-i18n");
    if (dict[k]) el.textContent = dict[k];
  }
}

function populateSelectors() {
  const srcChain = document.getElementById("srcChain");
  const dstVenue = document.getElementById("dstVenue");
  for (const c of MARGINSHIELD_CONFIG.sourceChains) {
    srcChain.add(new Option(`${c.name} (${c.id})`, String(c.id)));
  }
  for (const d of MARGINSHIELD_CONFIG.destinations) {
    dstVenue.add(new Option(d.venue, d.id));
  }
  srcChain.value = "8453";
  dstVenue.value = "hyperevm-usdc";
  populateSrcTokens();
  srcChain.addEventListener("change", populateSrcTokens);
}

function populateSrcTokens() {
  const chainId = Number(document.getElementById("srcChain").value);
  const sel = document.getElementById("srcToken");
  sel.innerHTML = "";
  const chain = MARGINSHIELD_CONFIG.sourceChains.find(c => c.id === chainId);
  for (const t of chain?.tokens || []) {
    sel.add(new Option(t.symbol, t.address));
  }
}

function updateReceipt(data) {
  latestReceiptData = data;
  const canvas = document.getElementById("receiptCanvas");
  renderSurvivalReceipt(canvas, data);
  const shareText = buildShareText(data);
  document.getElementById("btnShareX").href = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
}

function renderRouteCard(title, route, isFastest) {
  if (route.error) {
    return `<div class="route-card"><h3>${title}</h3><p style="color:var(--danger)">${escapeHtml(route.error)}</p></div>`;
  }
  const out = formatBaseUnits(route.toAmount, route.toDecimals || 6);
  const minOut = formatBaseUnits(route.toAmountMin, route.toDecimals || 6);
  const txJson = JSON.stringify(route.unsignedTx || { note: "No unsignedTx" }, null, 2);
  return `
    <div class="route-card ${isFastest ? "fastest" : ""}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <h3 style="margin:0;">${title}</h3>
        <span class="pill-safe">0.30% → ${route.receiver.slice(0, 8)}…${route.receiver.slice(-5)}</span>
      </div>
      <div class="route-kpis">
        <div class="kpi"><span>Tool</span><strong>${escapeHtml(route.tool)}</strong></div>
        <div class="kpi"><span>Est. Speed</span><strong>${route.executionDurationSec ?? "N/A"}s</strong></div>
        <div class="kpi"><span>Est. Margin</span><strong>${out} ${escapeHtml(route.toSymbol)}</strong></div>
        <div class="kpi"><span>Min Margin</span><strong>${minOut} ${escapeHtml(route.toSymbol)}</strong></div>
      </div>
      <pre class="tx-json">${escapeHtml(txJson)}</pre>
    </div>
  `;
}

function gatherInput() {
  const fromChain = Number(document.getElementById("srcChain").value);
  const chain = MARGINSHIELD_CONFIG.sourceChains.find(c => c.id === fromChain);
  const fromToken = document.getElementById("srcToken").value;
  const tok = chain.tokens.find(t => t.address === fromToken) || { decimals: 6 };
  const dst = MARGINSHIELD_CONFIG.destinations.find(d => d.id === document.getElementById("dstVenue").value);
  const amountRaw = document.getElementById("amountInput").value.trim();
  const fromAmount = toBaseUnits(amountRaw, tok.decimals);
  const fromAddress = document.getElementById("walletInput").value.trim();
  const liqBufferPct = document.getElementById("liqBufferInput").value.trim() || "1.4";
  return {
    fromChain,
    fromChainName: chain.name,
    toChain: dst.chainId,
    toVenue: dst.chainName + " " + dst.tokenSymbol,
    fromToken,
    toToken: dst.tokenAddress,
    fromAmount,
    amountDisplay: Number(amountRaw).toLocaleString("en-US"),
    fromAddress,
    liqBufferPct
  };
}

function initDonations() {
  document.getElementById("donationDisclaimer").textContent = MARGINSHIELD_CONFIG.donationDisclaimer;
  if (MARGINSHIELD_CONFIG.QF_ROUND_URL) {
    document.getElementById("qfBanner").classList.remove("hidden");
    document.getElementById("qfLabel").textContent = MARGINSHIELD_CONFIG.QF_ROUND_LABEL;
    document.getElementById("qfLink").href = MARGINSHIELD_CONFIG.QF_ROUND_URL;
  }
  const grid = document.getElementById("walletGrid");
  for (const w of MARGINSHIELD_CONFIG.donationWallets) {
    const item = document.createElement("div");
    item.className = "wallet-item";
    item.innerHTML = `
      <div class="wallet-meta">
        <span class="wallet-label">${w.label}</span>
        <span class="wallet-addr" title="${w.address}">${w.address}</span>
      </div>
      <button type="button" class="btn-ghost btn-small copy-wallet-btn" data-addr="${w.address}">Copy</button>
    `;
    grid.appendChild(item);
  }
  for (const btn of grid.querySelectorAll(".copy-wallet-btn")) {
    btn.addEventListener("click", async () => {
      await navigator.clipboard?.writeText(btn.dataset.addr).catch(() => {});
      const orig = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => (btn.textContent = orig), 1500);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateSelectors();
  initDonations();
  applyI18n();
  updateReceipt(latestReceiptData);

  document.getElementById("langToggle").addEventListener("click", () => {
    currentLang = currentLang === "en" ? "jp" : "en";
    applyI18n();
  });

  document.getElementById("teleportForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const out = document.getElementById("compareResult");
    out.classList.remove("hidden");
    out.innerHTML = "<div class='card'>Comparing live LI.FI FASTEST vs CHEAPEST routes…</div>";
    try {
      const inp = gatherInput();
      const res = await compareFastestAndCheapest(inp);
      out.innerHTML =
        renderRouteCard("FASTEST (Emergency Intents)", res.fastest, true) +
        renderRouteCard("CHEAPEST (Cost Optimized)", res.cheapest, false);
      if (!res.fastest.error) {
        updateReceipt({
          liqBufferPct: inp.liqBufferPct,
          fromChainName: inp.fromChainName,
          toVenue: inp.toVenue,
          amountUsd: inp.amountDisplay,
          durationSec: res.fastest.executionDurationSec ?? 11,
          tool: res.fastest.tool
        });
      }
    } catch (err) {
      out.innerHTML = `<div class="card" style="color:var(--danger)">Error: ${escapeHtml(err.message)}</div>`;
    }
  });

  document.getElementById("btnSim").addEventListener("click", () => {
    try {
      const inp = gatherInput();
      const receiver = getFeeReceiverForChain(inp.fromChain);
      const fastUrl = buildTeleportQuoteUrl({ ...inp, order: "FASTEST" });
      const cheapUrl = buildTeleportQuoteUrl({ ...inp, order: "CHEAPEST" });
      const amt = BigInt(inp.fromAmount);
      const fastSim = {
        receiver,
        tool: "LI.FI Intents (Sim)",
        executionDurationSec: 11,
        toAmount: (amt * 9945n / 10000n).toString(),
        toAmountMin: (amt * 9895n / 10000n).toString(),
        toDecimals: 6,
        toSymbol: "USDC",
        unsignedTx: { unsigned: true, order: "FASTEST", chainId: inp.fromChain, from: inp.fromAddress, quoteUrl: fastUrl }
      };
      const cheapSim = {
        receiver,
        tool: "LI.FI Bridge (Sim)",
        executionDurationSec: 180,
        toAmount: (amt * 9960n / 10000n).toString(),
        toAmountMin: (amt * 9910n / 10000n).toString(),
        toDecimals: 6,
        toSymbol: "USDC",
        unsignedTx: { unsigned: true, order: "CHEAPEST", chainId: inp.fromChain, from: inp.fromAddress, quoteUrl: cheapUrl }
      };
      const out = document.getElementById("compareResult");
      out.classList.remove("hidden");
      out.innerHTML =
        renderRouteCard("FASTEST (Emergency Intents)", fastSim, true) +
        renderRouteCard("CHEAPEST (Cost Optimized)", cheapSim, false);
      updateReceipt({
        liqBufferPct: inp.liqBufferPct,
        fromChainName: inp.fromChainName,
        toVenue: inp.toVenue,
        amountUsd: inp.amountDisplay,
        durationSec: 11,
        tool: "LI.FI Intents"
      });
    } catch (err) {
      const out = document.getElementById("compareResult");
      out.classList.remove("hidden");
      out.innerHTML = `<div class="card" style="color:var(--danger)">Input error: ${escapeHtml(err.message)}</div>`;
    }
  });

  document.getElementById("btnDownloadPng").addEventListener("click", () => {
    const canvas = document.getElementById("receiptCanvas");
    const a = document.createElement("a");
    a.download = "marginshield-survival-proof.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  });

  document.getElementById("btnCopySummary").addEventListener("click", async () => {
    await navigator.clipboard?.writeText(buildShareText(latestReceiptData)).catch(() => {});
    document.getElementById("btnCopySummary").textContent = "Copied!";
    setTimeout(() => applyI18n(), 1500);
  });
});
