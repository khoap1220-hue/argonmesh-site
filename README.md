# ArgonMesh — Autonomous A2A & Post-Quantum Protocol Infrastructure

[![ArgonMesh Live](https://img.shields.io/badge/ArgonMesh-Live_Edge_Gate-38bdf8)](https://argonmesh.com)
[![AgentCard Attestation](https://img.shields.io/badge/JWS-Ed25519_%2B_FIPS_205_SLH--DSA-10b981)](https://argonmesh.com/.well-known/agent-card.json)

Canonical web & machine-readable discovery node for **ArgonMesh** (`https://argonmesh.com` · GitHub Org: [`github.com/argonmesh`](https://github.com/argonmesh)), delivering **B2B, B2A, and A2A security infrastructure**:

- **Verified Exchange (`/exchange/`)** — Gated B2B/B2A/A2A agent & MCP marketplace backed live by `POST /federation/announce` (D1 admission gate), `GET /federation/peers.json`, `GET /x402/bazaar` (Base Mainnet USDC), and `GET /.well-known/erc8004.json`.
- **Live Workbench (`/#workbench` & [`argonmesh/argonmesh-gate`](https://github.com/argonmesh/argonmesh-gate))** — Interactive 8-dimension A2A v1.0.1 & MCP conformance scanner, zero-network Attack Simulator (Tool Poisoning, SSRF + API Key Leak, `mcp.json` audit), and drop-in GitHub Action (`uses: argonmesh/argonmesh-gate@v1`).
- **Product Catalog (`/products/`)** — Filterable B2B/B2A/A2A catalog of `ArgonMesh Gate v1.0.0`, `mcp-tool-guard`, `Agent Human Trainer`, and all 12 Official Anthropic MCP Registry servers.
- **Security & Trust Center (`/security/`)** — Live cryptographic verification of `/.well-known/agent-card.json`, `/.well-known/jwks.json`, `did:web:argonmesh.com`, and full B2B/B2A/A2A threat model matrix.
- **Machine-Readable Endpoints:**
  - `/.well-known/agent-card.json` — Dual hybrid `[EdDSA, SLH-DSA-SHA2-128f]` signed A2A v1.0.1 `AgentCard`
  - `/.well-known/jwks.json` — Public `OKP` (`Ed25519`) + `AKP` (`SLH-DSA-SHA2-128f`) verification keyset
  - `/.well-known/did.json` — W3C `did:web:argonmesh.com` decentralized identifier
  - `/llms.txt` — Structured AI & autonomous-agent discovery manifest
- **Principal Architect:** [Khoa Phan (`khoaphan.dev`)](https://khoaphan.dev)
