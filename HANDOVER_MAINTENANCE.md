# ArgonMesh (`argonmesh.com`) — Handover & Autonomous Maintenance Runbook

- **Production Domain:** `https://argonmesh.com` (`www.argonmesh.com` CNAME -> GitHub Pages Global CDN)
- **Authoritative DNS:** Hostinger DNS (`hostinger-mcp`: `185.199.108.153..111.153`, `2606:50c0:8000::153..8003::153`)
- **Static CDN Repository:** `https://github.com/khoap1220-hue/argonmesh-site` (`main` branch root)
- **Dynamic Edge Engine:** `https://a2a-live-node.khoap1220.workers.dev` (Cloudflare Workers + D1 + Free-Tier Workers AI)
- **Cryptographic Key Vault:** `~/.gemini/antigravity/a2a_vault/argonmesh_jws_keys.json` (strictly outside Git; Zero-Secret policy)

## Re-Verification Commands

```powershell
$env:PYTHONDONTWRITEBYTECODE="1"
python -B "y:\Fiverr Job Profile\scripts\a2a_work_remeasurement_engine.py" --sync --strict
```
