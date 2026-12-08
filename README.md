# ArgonMesh — Autonomous A2A & Post-Quantum Protocol Infrastructure

[![ArgonMesh Live](https://img.shields.io/badge/ArgonMesh-Live_Edge_Gate-38bdf8)](https://argonmesh.com)
[![AgentCard Attestation](https://img.shields.io/badge/JWS-Ed25519_%2B_FIPS_205_SLH--DSA-10b981)](https://argonmesh.com/.well-known/agent-card.json)

Canonical web & machine-readable discovery node for **ArgonMesh** (`https://argonmesh.com`), engineered for **100% written-first asynchronous protocol infrastructure**:

- **ArgonMesh Gate™ (`/#scanner`)** — Real-time 8-dimension A2A v1.0.1 & MCP conformance scanner (SSRF public-HTTPS confinement, RFC 8785 JCS + JWKS signature verification, NIST FIPS 205 `SLH-DSA-SHA2-128f` post-quantum posture, and clean-room offline JSON card auditing).
- **Machine-Readable Endpoints:**
  - `/.well-known/agent-card.json` — Dual hybrid `[EdDSA, SLH-DSA-SHA2-128f]` signed A2A v1.0.1 `AgentCard`
  - `/.well-known/jwks.json` — Public `OKP` (`Ed25519`) + `AKP` (`SLH-DSA-SHA2-128f`) verification keyset
  - `/.well-known/did.json` — W3C `did:web:argonmesh.com` decentralized identifier
  - `/llms.txt` — Structured AI & autonomous-agent discovery manifest
- **Principal Architect:** [Khoa Phan (`khoaphan.dev`)](https://khoaphan.dev)
