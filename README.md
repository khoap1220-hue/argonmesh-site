# ArgonMesh — Autonomous A2A & Post-Quantum Protocol Infrastructure

[![ArgonMesh Live](https://img.shields.io/badge/ArgonMesh-Live_Edge_Gate_v1.5.1-38bdf8)](https://argonmesh.com)
[![AgentCard Attestation](https://img.shields.io/badge/JWS-Ed25519_%2B_FIPS_205_SLH--DSA-10b981)](https://argonmesh.com/.well-known/agent-card.json)
[![x402-conformance](https://img.shields.io/badge/x402--conformance-10%2F10_Maintainer--Verified_%23294-10b981)](https://github.com/atsp-protocol/x402-conformance/pull/294)

Canonical web & machine-readable discovery node for **ArgonMesh** (`https://argonmesh.com` · GitHub Org: [`github.com/argonmesh`](https://github.com/argonmesh)), delivering **B2B, B2A, and A2A security infrastructure**:

- **Global Security Index (`/index/`)** — Open Rubric `v2.0.0` (MCP) & `v3.0.0` (Fair External A2A) passive audit covering 717 live report cards (585 Official Anthropic MCP Registry + 132 A2A peers), plus zero-upload 5-second `mcp.json` auditor.
- **Verified Exchange (`/exchange/`)** — Gated B2B/B2A/A2A agent & MCP marketplace backed live by `POST /federation/announce` (D1 admission gate), `GET /federation/peers.json` (JCS-Signed Federation Directory), `GET /x402/bazaar` (Base Mainnet USDC), and `GET /.well-known/erc8004.json`.
- **Live Workbench (`/#workbench` & [`argonmesh/argonmesh-gate`](https://github.com/argonmesh/argonmesh-gate))** — Interactive 8-dimension A2A v1.0.1 & MCP conformance scanner, zero-network Attack Simulator, PyPI CLI (`pip install argonmesh-gate==1.5.1` · `v1.5.1`, zero-dep Ed25519 `fulfillment-receipt/1` & `quote-lock/1` CLI), 5-line `pre-commit` hook, and drop-in GitHub Action (`uses: argonmesh/argonmesh-gate@v1`).
- **Product Catalog (`/products/`)** — Filterable B2B/B2A/A2A catalog of `ArgonMesh Gate v1.5.1`, `ArgonMesh Proxy v1.3.0` (`ghcr.io/argonmesh/argonmesh-proxy:latest` — Two-Way Buyer/Seller Mandate Firewall, SQLite WAL, `--trust-api-url`), `a2a-live-node v1.10.1` (Cloudflare Edge live, `x402-conformance 10/10 Maintainer-Verified (#294)`, HSTS green, `/trust/score` & `/notary/receipt`), `argonmesh-mcp-guard v1.0.0` (`mcp-tool-guard`), `Agent Human Trainer`, and all 12 Official Anthropic MCP Registry servers.
- **Security & Trust Center (`/security/`)** — Live cryptographic verification of `/.well-known/agent-card.json`, `/.well-known/jwks.json`, `did:web:argonmesh.com`, and full B2B/B2A/A2A threat model matrix.
- **Machine-Readable Endpoints:**
  - `/.well-known/agent-card.json` — Dual hybrid `[EdDSA, SLH-DSA-SHA2-128f]` signed A2A v1.0.1 `AgentCard`
  - `/.well-known/agent.json` — A2A `v0.3.0` compatibility `AgentCard`
  - `/.well-known/jwks.json` — Public `OKP` (`Ed25519`) + `AKP` (`SLH-DSA-SHA2-128f`) verification keyset
  - `/.well-known/did.json` — W3C `did:web:argonmesh.com` decentralized identifier
  - `/.well-known/security.txt` — RFC 9116 vulnerability disclosure policy
  - `/llms.txt` — Structured AI & autonomous-agent discovery manifest
- **Principal Architect:** [Khoa Phan (`khoaphan.dev`)](https://khoaphan.dev)
