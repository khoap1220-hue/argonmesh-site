/* ArgonMesh Exchange Client v1.0 — Live Gated A2A / x402 / MCP Marketplace Runtime */
(function () {
  "use strict";

  const EDGE_API_BASE = "https://a2a-live-node.khoap1220.workers.dev";

  const BASELINE_A2A_PEERS = [
    {
      id: "peer-argonmesh",
      type: "a2a",
      model: "A2A / B2B",
      name: "ArgonMesh Sovereign Gate Node",
      subtitle: "https://argonmesh.com/.well-known/agent-card.json",
      url: "https://argonmesh.com/.well-known/agent-card.json",
      probeUrl: "https://argonmesh.com/.well-known/agent-card.json",
      iq: 150,
      trustBadge: "SOVEREIGN PQC",
      trustClass: "pill-ok",
      cryptoNote: "Ed25519 + SLH-DSA-SHA2-128f",
      settlement: "Free / Open Gate",
      skills: ["a2a", "pqc", "slh-dsa", "ssrf", "mcp", "security"]
    },
    {
      id: "peer-khoaphan",
      type: "a2a",
      model: "A2A / B2B",
      name: "Khoa Phan — Principal A2A Practice",
      subtitle: "https://khoaphan.dev/.well-known/agent-card.json",
      url: "https://khoaphan.dev/.well-known/agent-card.json",
      probeUrl: "https://khoaphan.dev/.well-known/agent-card.json",
      iq: 150,
      trustBadge: "SOVEREIGN PQC",
      trustClass: "pill-ok",
      cryptoNote: "Ed25519 + SLH-DSA-SHA2-128f",
      settlement: "Written B2B Charter",
      skills: ["a2a", "pqc", "audit", "protocol", "mcp"]
    },
    {
      id: "peer-edge-node",
      type: "a2a",
      model: "A2A / B2A",
      name: "a2a-live-node Cloudflare Edge Gateway",
      subtitle: "https://a2a-live-node.khoap1220.workers.dev/.well-known/agent-card.json",
      url: "https://a2a-live-node.khoap1220.workers.dev/.well-known/agent-card.json",
      probeUrl: "https://a2a-live-node.khoap1220.workers.dev/.well-known/agent-card.json",
      iq: 150,
      trustBadge: "VERIFIED JWS",
      trustClass: "pill-ok",
      cryptoNote: "RFC 8785 JCS · JSON-RPC + SSE",
      settlement: "Free + x402 USDC",
      skills: ["a2a", "edge", "x402", "erc8004", "iq"]
    }
  ];

  const REGISTRY_MCP_LISTINGS = [
    { id: "mcp-tool-guard", model: "B2B / B2A", name: "mcp-tool-guard", desc: "5-layer MCP tool-poisoning defense & hybrid Ed25519 + SLH-DSA signing", url: "https://registry.modelcontextprotocol.io/v0/servers?search=mcp-tool-guard&limit=5" },
    { id: "a2a-iq-mcp", model: "A2A", name: "a2a-iq-mcp", desc: "8-dimension A2A v1.0.1 conformance benchmark & SSRF/JWS scorer", url: "https://registry.modelcontextprotocol.io/v0/servers?search=a2a-iq-mcp&limit=5" },
    { id: "a2a-x402-guard-mcp", model: "B2A / A2A", name: "a2a-x402-guard-mcp", desc: "Base Mainnet x402 EIP-3009 replay protection & integer USDC math", url: "https://registry.modelcontextprotocol.io/v0/servers?search=a2a-x402-guard-mcp&limit=5" },
    { id: "a2a-registry-bridge-mcp", model: "B2A / A2A", name: "a2a-registry-bridge-mcp", desc: "MCP-to-A2A v1.0.1 discovery & JSON-RPC translation bridge", url: "https://registry.modelcontextprotocol.io/v0/servers?search=a2a-registry-bridge-mcp&limit=5" },
    { id: "a2a-task-orchestrator-mcp", model: "A2A", name: "a2a-task-orchestrator-mcp", desc: "Multi-agent task FSM confinement & handoff verification", url: "https://registry.modelcontextprotocol.io/v0/servers?search=a2a-task-orchestrator-mcp&limit=5" },
    { id: "a2a-wiki", model: "B2B / A2A", name: "a2a-wiki", desc: "Machine-readable protocol specification server for autonomous agents", url: "https://registry.modelcontextprotocol.io/v0/servers?search=a2a-wiki&limit=5" },
    { id: "caido-mcp", model: "B2B", name: "caido-mcp", desc: "Authorized AppSec proxy & traffic analysis MCP bridge", url: "https://registry.modelcontextprotocol.io/v0/servers?search=caido-mcp&limit=5" },
    { id: "anythingllm-mcp", model: "B2B / B2A", name: "anythingllm-mcp", desc: "Workspace-scoped RAG & enterprise LLM knowledge MCP connector", url: "https://registry.modelcontextprotocol.io/v0/servers?search=anythingllm-mcp&limit=5" },
    { id: "shopnex-mcp", model: "B2A", name: "shopnex-mcp", desc: "Headless e-commerce catalog & order boundary for AI shopping agents", url: "https://registry.modelcontextprotocol.io/v0/servers?search=shopnex-mcp&limit=5" },
    { id: "wakatime-mcp", model: "B2B", name: "wakatime-mcp", desc: "Engineering telemetry & analytics MCP bridge for internal copilots", url: "https://registry.modelcontextprotocol.io/v0/servers?search=wakatime-mcp&limit=5" },
    { id: "trefle-mcp", model: "B2A", name: "trefle-mcp", desc: "Structured API wrapper with strict pagination & schema enforcement", url: "https://registry.modelcontextprotocol.io/v0/servers?search=trefle-mcp&limit=5" },
    { id: "blender-mcp-suite", model: "B2B", name: "blender-mcp-suite", desc: "Deterministic 3D pipeline automation & asset verification MCP bridge", url: "https://registry.modelcontextprotocol.io/v0/servers?search=blender-mcp-suite&limit=5" }
  ].map(function (m) {
    return {
      id: "reg-" + m.id,
      type: "mcp",
      model: m.model,
      name: "io.github.khoap1220-hue/" + m.name,
      subtitle: m.desc,
      url: m.url,
      probeUrl: null,
      iq: null,
      trustBadge: "REGISTRY LIVE",
      trustClass: "pill-ok",
      cryptoNote: "Official Anthropic MCP Registry · GPG-Signed",
      settlement: "Free / Open Source",
      skills: [m.id, m.model.toLowerCase(), m.desc.toLowerCase(), "mcp", "registry"]
    };
  });

  function escHtml(s) {
    return String(s === null || s === undefined ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeHttpUrl(u) {
    try {
      const parsed = new URL(String(u || "").trim(), window.location.origin);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.toString();
      }
    } catch (_) {}
    return "#";
  }

  let livePeers = BASELINE_A2A_PEERS.slice();
  let liveX402 = [];
  let activeType = "all";
  let searchTerm = "";

  function allListings() {
    return livePeers.concat(liveX402, REGISTRY_MCP_LISTINGS);
  }

  function renderTable() {
    const tbody = document.getElementById("exchange-tbody");
    const countLabel = document.getElementById("exchange-count-label");
    if (!tbody) return;

    const q = searchTerm.trim().toLowerCase();
    const filtered = allListings().filter(function (it) {
      if (activeType !== "all" && it.type !== activeType) return false;
      if (!q) return true;
      const hay = (it.name + " " + it.subtitle + " " + it.model + " " + it.cryptoNote + " " + it.settlement + " " + (it.skills || []).join(" ")).toLowerCase();
      return hay.indexOf(q) >= 0;
    });

    if (countLabel) {
      countLabel.textContent = filtered.length + " verified listing" + (filtered.length === 1 ? "" : "s") + " shown";
    }

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="mono" style="text-align:center;color:var(--text-muted);padding:26px;">No verified listings match your filter.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (it) {
      const iqHtml = it.iq ? '<span class="pill pill-info">IQ ' + escHtml(it.iq) + "</span> " : "";
      const probeBtn = it.probeUrl
        ? '<button type="button" class="preset-chip ex-probe-btn" data-probe-url="' + escHtml(it.probeUrl) + '">Probe Live</button>'
        : "";
      return (
        "<tr>" +
          "<td>" +
            '<div style="font-weight:600;color:#ffffff;">' + escHtml(it.name) + "</div>" +
            '<div class="mono" style="font-size:0.72rem;color:var(--text-muted);margin-top:2px;word-break:break-word;">' + escHtml(it.subtitle) + "</div>" +
          "</td>" +
          '<td class="mono" style="white-space:nowrap;">' + escHtml(it.model) + "</td>" +
          "<td>" +
            '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:4px;">' +
              '<span class="pill ' + escHtml(it.trustClass) + '">' + escHtml(it.trustBadge) + "</span>" +
              iqHtml +
            "</div>" +
            '<div class="mono" style="font-size:0.7rem;color:var(--text-muted);">' + escHtml(it.cryptoNote) + "</div>" +
          "</td>" +
          '<td class="mono" style="font-size:0.75rem;color:var(--text-primary);white-space:nowrap;">' + escHtml(it.settlement) + "</td>" +
          '<td><div style="display:flex;gap:6px;flex-wrap:wrap;">' +
            probeBtn +
            '<a href="' + escHtml(safeHttpUrl(it.url)) + '" target="_blank" rel="noopener" class="preset-chip">Inspect ↗</a>' +
          "</div></td>" +
        "</tr>"
      );
    }).join("");

    tbody.querySelectorAll(".ex-probe-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        runInlineProbe(btn.getAttribute("data-probe-url"));
      });
    });
  }

  async function runInlineProbe(targetUrl) {
    const box = document.getElementById("exchange-probe-box");
    const resEl = document.getElementById("exchange-probe-result");
    if (!box || !resEl) return;
    box.style.display = "block";
    resEl.style.color = "var(--accent-signal)";
    resEl.textContent = "Probing " + targetUrl + " via ArgonMesh Edge Gate (SSRF confinement + JWS/SLH-DSA verification)...";
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });

    try {
      const r = await fetch(EDGE_API_BASE + "/iq/probe-live", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl, rpcProbe: true })
      });
      const d = await r.json();
      const item = d && Array.isArray(d.results) ? d.results[0] : null;
      if (!d.ok || !item || !item.ok) {
        throw new Error((item && item.error) || d.error || "Probe failed or blocked.");
      }
      resEl.style.color = "#34d399";
      resEl.textContent =
        "PASS | " + (item.agentName || targetUrl) +
        " | IQ=" + item.iq +
        " | sig=" + (item.signatureStatus || "UNSIGNED") +
        " | pqc=" + (item.pqcAlg || item.pqcPosture || "NONE") +
        " | findings=" + (Array.isArray(item.findings) ? item.findings.length : 0) +
        " | latency=" + (item.latencyMs || 0) + "ms";
    } catch (err) {
      resEl.style.color = "#fb7185";
      resEl.textContent = "BLOCKED / ERROR: " + err.message;
    }
  }

  async function hydrateLiveFeeds() {
    const peersStat = document.getElementById("ex-stat-peers");
    const x402Stat = document.getElementById("ex-stat-x402");

    // 1. Fetch live x402 v2 paid services
    try {
      const xr = await fetch(EDGE_API_BASE + "/x402/bazaar");
      if (xr.ok) {
        const xd = await xr.json();
        const items = Array.isArray(xd.items) ? xd.items : [];
        const seen = {};
        liveX402 = [];
        items.forEach(function (item, idx) {
          const acc = Array.isArray(item.accepts) && item.accepts[0] ? item.accepts[0] : {};
          const method = (acc.outputSchema && acc.outputSchema.input && acc.outputSchema.input.method) || "POST";
          const key = method + ":" + item.resource;
          if (seen[key]) return;
          seen[key] = true;
          const micro = Number(acc.amount || 20000);
          const usd = (micro / 1e6).toFixed(2);
          liveX402.push({
            id: "x402-" + idx,
            type: "x402",
            model: "B2A / A2A",
            name: method + " " + String(item.resource || "").replace(/^https?:\/\/[^/]+/, ""),
            subtitle: item.description || "x402 v2 Paid Security Endpoint",
            url: EDGE_API_BASE + "/x402/bazaar",
            probeUrl: null,
            iq: 150,
            trustBadge: "X402 BASE USDC",
            trustClass: "pill-info",
            cryptoNote: "x402 v2 · EIP-3009 · " + (acc.network || "eip155:8453"),
            settlement: "$" + usd + " USDC / call",
            skills: ["x402", "usdc", "base", "eip3009", "payment", "audit", "b2a", "a2a"]
          });
        });
        if (x402Stat && liveX402.length > 0) x402Stat.textContent = String(liveX402.length);
      }
    } catch (_) {}

    // 2. Fetch live signed federation peers from Cloudflare D1
    try {
      const pr = await fetch(EDGE_API_BASE + "/federation/peers.json");
      if (pr.ok) {
        const pd = await pr.json();
        const peers = Array.isArray(pd.peers) ? pd.peers : [];
        if (peers.length > 0) {
          livePeers = peers.map(function (p) {
            const isPqc = String(p.pqcPosture || "").indexOf("HYBRID") === 0 || p.trustTier === "sovereign_pqc";
            const isSig = String(p.signatureStatus || "").indexOf("VERIFIED") === 0;
            return {
              id: "peer-" + (p.peerId || p.origin),
              type: "a2a",
              model: "A2A",
              name: p.agentName || p.name || p.origin,
              subtitle: p.agentCardUrl || (p.origin + "/.well-known/agent-card.json"),
              url: p.agentCardUrl || p.origin,
              probeUrl: p.agentCardUrl || (p.origin + "/.well-known/agent-card.json"),
              iq: Number(p.iq || 120),
              trustBadge: isPqc ? "SOVEREIGN PQC" : (isSig ? "VERIFIED JWS" : "CONFORMANT"),
              trustClass: isPqc || isSig ? "pill-ok" : "pill-info",
              cryptoNote: isPqc ? ("Ed25519 + " + (p.pqcAlg || "SLH-DSA-SHA2-128f")) : (p.signatureStatus || "A2A v1.0.1"),
              settlement: "Free / Federated RPC",
              skills: (Array.isArray(p.skillTags) ? p.skillTags : []).concat(["a2a", "federation"])
            };
          });
          if (peersStat) peersStat.textContent = String(livePeers.length);
        } else if (peersStat) {
          peersStat.textContent = String(livePeers.length);
        }
      } else if (peersStat) {
        peersStat.textContent = String(livePeers.length);
      }
    } catch (_) {
      if (peersStat) peersStat.textContent = String(livePeers.length);
    }

    renderTable();
  }

  async function submitAnnounce(targetUrl) {
    const outEl = document.getElementById("announce-output");
    if (!outEl) return;
    outEl.innerHTML =
      '<div class="mono" style="color:var(--accent-signal);font-size:0.82rem;">Running ArgonMesh Admission Gate against ' +
      escHtml(targetUrl) + " (SSRF check + AgentCard JWS/SLH-DSA verification + D1 indexing)...</div>";

    try {
      const resp = await fetch(EDGE_API_BASE + "/federation/announce", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: targetUrl })
      });
      const data = await resp.json();

      if (!resp.ok || !data.ok) {
        outEl.innerHTML =
          '<div class="score-header">' +
            '<div><div class="iq-badge" style="color:#fb7185;">ADMISSION BLOCKED</div>' +
            '<div class="mono" style="font-size:0.74rem;color:var(--text-secondary);">HTTP ' + resp.status + " · " + escHtml(data.code || "REJECTED") + "</div></div>" +
            '<span class="pill pill-danger">NOT INDEXED</span>' +
          "</div>" +
          '<div class="feed-item" style="border-color:rgba(244,63,94,0.55);background:rgba(244,63,94,0.08);">' +
            '<div class="feed-meta"><span style="color:#fb7185;font-weight:700;">' + escHtml(data.code || "GATE_REJECT") + '</span><span style="color:#fb7185;">CRITICAL</span></div>' +
            "<div>" + escHtml(data.error || "Target failed admission security rules.") + "</div>" +
          "</div>";
        return;
      }

      if (!data.indexed) {
        const diag = data.diagnostics || {};
        const fList = Array.isArray(diag.findings) ? diag.findings : [];
        const fHtml = fList.slice(0, 3).map(function (f) {
          return '<div class="feed-item" style="border-color:rgba(245,158,11,0.45);"><div class="feed-meta"><span>' + escHtml(f.code || "FINDING") + "</span><span>" + escHtml(f.severity || "HIGH") + "</span></div><div>" + escHtml(f.detail || "") + "</div></div>";
        }).join("");
        outEl.innerHTML =
          '<div class="score-header">' +
            '<div><div class="iq-badge" style="color:#fbbf24;">REJECTED · BELOW THRESHOLD</div>' +
            '<div class="mono" style="font-size:0.74rem;color:var(--text-secondary);">' + escHtml(data.reason || "NOT_ELIGIBLE") + " · IQ " + escHtml(diag.iq || 0) + "</div></div>" +
            '<span class="pill pill-warn">NOT INDEXED</span>' +
          "</div>" +
          (fHtml || '<div class="feed-item">Sign your AgentCard with `mcp-tool-guard pqc-sign-card` or fix conformance findings and re-submit.</div>');
        return;
      }

      const peer = data.peer || {};
      const badgeMd = "[![ArgonMesh Verified](https://a2a-live-node.khoap1220.workers.dev/federation/peers/" + encodeURIComponent(peer.peerId || "") + "/badge.svg)](https://argonmesh.com/exchange/)";
      outEl.innerHTML =
        '<div class="score-header">' +
          '<div><div class="iq-badge">VERIFIED &amp; LISTED · IQ ' + escHtml(peer.iq || 150) + "</div>" +
          '<div class="mono" style="font-size:0.74rem;color:var(--text-secondary);">' + escHtml(peer.agentName || peer.origin || targetUrl) + " · " + escHtml(peer.trustTier || "verified") + "</div></div>" +
          '<div class="status-pills">' +
            '<span class="pill pill-ok">' + escHtml(peer.signatureStatus || "VERIFIED") + "</span>" +
            (peer.pqcAlg ? '<span class="pill pill-ok">' + escHtml(peer.pqcAlg) + "</span>" : "") +
          "</div>" +
        "</div>" +
        '<div class="feed-item" style="border-color:rgba(16,185,129,0.4);color:#34d399;">Indexed in ArgonMesh Exchange D1 Ledger. External agents can now discover this peer via <code>GET /federation/peers.json</code>.</div>' +
        '<div class="badge-copy-box">' +
          '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + escHtml(badgeMd) + "</span>" +
          '<button type="button" class="preset-chip" id="copy-ex-badge">Copy Badge</button>' +
        "</div>";

      const cb = document.getElementById("copy-ex-badge");
      if (cb) {
        cb.addEventListener("click", function () {
          navigator.clipboard.writeText(badgeMd).then(function () {
            cb.textContent = "Copied!";
            setTimeout(function () { cb.textContent = "Copy Badge"; }, 1600);
          });
        });
      }
      hydrateLiveFeeds();
    } catch (err) {
      outEl.innerHTML = '<div class="feed-item" style="border-color:rgba(244,63,94,0.5);color:#fda4af;">Network error reaching Edge Admission Gate: ' + escHtml(err.message) + "</div>";
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("exchange-announce-form");
    const urlInput = document.getElementById("announce-url-input");
    if (form && urlInput) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        const val = urlInput.value.trim();
        if (val) submitAnnounce(val);
      });
    }

    document.querySelectorAll("[data-announce-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const u = btn.getAttribute("data-announce-preset");
        if (urlInput) urlInput.value = u;
        submitAnnounce(u);
      });
    });

    const searchEl = document.getElementById("exchange-search");
    if (searchEl) {
      searchEl.addEventListener("input", function () {
        searchTerm = searchEl.value || "";
        renderTable();
      });
    }

    document.querySelectorAll("[data-ex-type]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeType = btn.getAttribute("data-ex-type") || "all";
        document.querySelectorAll("[data-ex-type]").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        renderTable();
      });
    });

    const closeBtn = document.getElementById("close-probe-box");
    const probeBox = document.getElementById("exchange-probe-box");
    if (closeBtn && probeBox) {
      closeBtn.addEventListener("click", function () { probeBox.style.display = "none"; });
    }

    renderTable();
    hydrateLiveFeeds();
  });
})();
