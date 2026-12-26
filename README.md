# n8n-nodes-renderhub

Official **RenderHub** community node for [n8n](https://n8n.io/) — convert HTML, URLs, Markdown, and JSON Invoices into crisp UTF-8 PDFs, clean cookie-banner-free screenshots, and `1200x630` Open Graph images.

Works seamlessly with **RenderHub Cloud** or your own **$149 Self-Hosted Docker** instance.

- **n8n Integration Guide:** https://render.softwarehub.vn/n8n
- **API Documentation:** https://render.softwarehub.vn/docs
- **Source Code:** https://github.com/thienv29/n8n-nodes-renderhub (v1.0.1)
- **Pricing & Never-Expiring Credits:** https://render.softwarehub.vn/pricing
- **Self-Hosted Docker ($149 One-Time):** https://render.softwarehub.vn/self-hosted

---

## Highlights

- **100 Free Credits** on signup to test every endpoint immediately.
- **Never-Expiring $9 Credit Packs** — pay only for what you render, no monthly lock-in.
- **Self-Hosted Docker ($149 one-time)** — point the credential's Base URL to your private Docker container for unlimited renders and complete data privacy.
- **Clean Binary Output** — every operation returns a ready-to-use `data` binary property (`application/pdf` or `image/png`) for Slack, Email, Google Drive, S3, Telegram, or HTTP nodes.
- **Full UTF-8 & CJK/Vietnamese Support** — crisp typography out of the box.

---

## Installation

### In n8n UI (Recommended)

1. Open your n8n instance and go to **Settings → Community Nodes**.
2. Click **Install**.
3. Enter the package name:
   ```
   n8n-nodes-renderhub
   ```
4. Acknowledge the community node notice and click **Install**.

### Via npm (Self-Hosted n8n)

```bash
npm install n8n-nodes-renderhub
```

---

## Credentials Setup

1. Create a new credential of type **RenderHub API**.
2. Set **Base URL**:
   - **RenderHub Cloud:** `https://render.softwarehub.vn` (default)
   - **Self-Hosted Docker ($149):** Your private URL (e.g. `http://renderhub:3000` or `https://pdf.yourdomain.com`)
3. Enter your **API Key** (sent via the `X-API-Key` header).
4. Click **Save** — n8n verifies your key against `GET /v1/account`.

---

## Supported Operations

| Operation | Endpoint | Output Binary | Description |
| :--- | :--- | :--- | :--- |
| **HTML or URL to PDF** | `POST /v1/pdf` | `document.pdf` (`application/pdf`) | Convert a live URL or raw HTML into a PDF (`A4`, `Letter`, `Legal`, `Tabloid`, optional `landscape`). |
| **Markdown to PDF** | `POST /v1/markdown-pdf` | `report.pdf` (`application/pdf`) | Render Markdown with optional title and theme (`executive` default, `github`, `minimal`). |
| **Invoice to PDF** | `POST /v1/invoice` | `invoice.pdf` (`application/pdf`) | Generate structured invoices with currency, `taxRatePercent`, sender/recipient (`from`, `to`), JSON line items, notes, and payment instructions. |
| **Screenshot** | `POST /v1/screenshot` | `screenshot.png` (`image/png`) | Capture clean PNG screenshots with configurable viewport (`320–1920` × `240–1440`), `fullPage`, `blockBanners` (cookie-banner blocking), and `darkMode`. |
| **OG Image** | `GET /v1/og` | `og-image.png` (`image/png`) | Generate `1200x630` social share Open Graph PNG images with `title`, optional `subtitle`, and `badge`. |

---

## Self-Hosted Docker ($149 One-Time)

Need unlimited renders, zero per-request fees, or strict data residency inside your VPC? Deploy RenderHub locally with Docker and simply update the **Base URL** in your **RenderHub API** credential inside n8n.

Learn more: https://render.softwarehub.vn/self-hosted

---

## Release with npm Provenance & n8n Creator Portal

This package includes a GitHub Actions workflow ([`.github/workflows/publish-npm.yml`](.github/workflows/publish-npm.yml)) that publishes releases to npm with **Sigstore provenance attestations** (`npm publish --provenance --access public`):

1. Add an automation token from npm as the `NPM_TOKEN` repository secret in GitHub Settings → Secrets and variables → Actions.
2. Bump `"version"` in `package.json` and commit to `main`.
3. Tag and push to trigger the release:
   ```bash
   git tag v1.0.1 && git push origin v1.0.1
   ```
   You can also trigger a manual release via the **Actions → Publish to npm → Run workflow** button (`workflow_dispatch`).
4. Once published on npm with provenance, submit `n8n-nodes-renderhub` for verification in the [n8n Creator Portal](https://creators.n8n.io/).

---

## License

MIT © 2026 [Vu Quy Thien](mailto:thienv29@gmail.com)
