# Configuration Guide — Advanced settings and options

This guide walks you through configuring NOFX, from first-run security through AI providers, exchange accounts, trader parameters, and risk limits.

---

## 1. Configuration order

Configure NOFX in this order:

1. **First-run security** — set up the setup token, admin password, and bind address before exposing anything.
2. **AI provider** — choose the model NOFX uses to make trading decisions.
3. **Exchange account** — add Binance and/or Hyperliquid API credentials.
4. **Trader parameters** — create traders combining an AI model, an exchange, and a strategy.
5. **Risk limits** — set position, leverage, and loss limits.
6. **Pre-flight checklist** — verify everything works before trading real funds.

---

## 2. First-run security

NOFX serves plain HTTP by default and publishes the web UI and API on `127.0.0.1` only. Do **not** publish ports 3000 or 8080 on a public interface.

### Setup token

Whoever creates the first account owns the instance. Creating it requires a setup token:

- By default the server generates a random token at startup and prints it to its log while no account exists:

  ```bash
  docker compose logs nofx | grep "Setup token"
  ```

- `install.sh` prints it at the end of installation.
- To choose your own, set `NOFX_SETUP_TOKEN` (16 characters or more) before the first start. Use this on platforms such as Railway, where you configure variables before deploying.

Enter the token on the registration page together with your email and password. The token is ignored once an account exists. A generated token changes on every restart until then.

### Remote access (optional)

Pick one of the two options below; see [Remote access, HTTPS and first-run setup](../getting-started/https.md) for details:

- **Option 1: SSH tunnel** (no domain needed) — `ssh -N -L 3000:127.0.0.1:3000 user@your-server`
- **Option 2: HTTPS with automatic certificates** (domain needed) — add `NOFX_DOMAIN` and `CORS_ALLOWED_ORIGINS` to `.env`, then run `docker compose -f docker-compose.prod.yml -f docker-compose.https.yml up -d`.

### Admin mode (single-user)

For single-tenant/self-hosted usage, enable strict admin-only access:

1. In `config.json` set:

   ```jsonc
   {
     "admin_mode": true,
     "jwt_secret": "YOUR_JWT_SECRET"
   }
   ```

2. Set `NOFX_ADMIN_PASSWORD` (hashed on startup).
3. Login at `/login` using the admin password.

---

## 3. AI provider fields

NOFX uses large language models (LLMs) to make trading decisions. Supported providers:

| Provider | Notes |
|----------|-------|
| DeepSeek | Recommended for cost/performance (~$0.10–0.50/day per trader) |
| Qwen | Alibaba Cloud Tongyi Qianwen (~$0.20–0.80/day per trader) |
| Custom OpenAI-compatible | OpenAI, Claude via proxy, or other OpenAI-compatible endpoints |

### AI provider configuration

Configure the AI provider through the web UI at `http://localhost:3000` or via `.env`:

| Field | Description | Example |
|-------|-------------|---------|
| `NOFX_AI_PROVIDER` | AI provider name | `deepseek`, `qwen`, `custom` |
| `NOFX_AI_API_KEY` | API key for the provider | `sk-...` |
| `NOFX_AI_BASE_URL` | Custom base URL (OpenAI-compatible only) | `https://api.example.com/v1` |
| `NOFX_AI_MODEL` | Model name | `deepseek-chat`, `qwen-turbo` |

Each trader can use a different AI model, so you can A/B test different models.

### AI cost estimates

Estimates based on typical usage (1 trader, 5-minute decision intervals). Actual costs vary by provider:

- DeepSeek: ~$0.10–0.50 per day
- Qwen: ~$0.20–0.80 per day
- Custom API (e.g., OpenAI GPT-4): ~$2–5 per day

NOFX provides historical performance feedback in each decision prompt, allowing the AI to adjust its strategy over time.

---

## 4. Exchange account setup

NOFX connects to exchanges via API keys. Create traders for each exchange you want to trade on.

### Binance Futures

1. Log in to [Binance Futures](https://www.binance.com/en/futures/BTCUSDT).
2. Go to **Account → API Management → Create API**.
3. Enable **Futures** trading.
4. **Enable IP whitelist** and restrict to your server's IP.
5. Copy the API key and secret into NOFX.

**Position mode:** NOFX uses `PositionSide(LONG/SHORT)`, which requires **Hedge Mode**.
- Login to Binance Futures → **⚙️ Preferences** → **Position Mode** → **Hedge Mode**.
- ⚠️ Close all positions first before switching.

See [Issue #202](https://github.com/NoFxAiOS/nofx/issues/202) for details.

### Hyperliquid

1. Visit [Hyperliquid App](https://app.hyperliquid.xyz/) → **API Settings**.
2. Create an API key and copy it into NOFX.

### Best practices

- ✅ Use a **subaccount** dedicated to NOFX for better risk isolation. (Some subaccounts have restrictions, e.g. 5x max leverage on Binance.)
- ✅ Never commit API keys to git; use environment variables.
- ✅ Restrict IP access on exchange API keys.
- ✅ Enable 2FA on your exchange accounts.

---

## 5. Trader parameters

A trader combines an AI model, an exchange, and a strategy. You can run multiple traders simultaneously with different configurations.

| Parameter | Description | Default |
|-----------|-------------|---------|
| AI model | Model used for trading decisions | DeepSeek |
| Exchange | Exchange the trader connects to | Binance Futures |
| Decision interval | How often the AI makes decisions | 3–5 minutes |
| Coin selection pool | Coins the trader considers | Default coin list |
| Leverage | Leverage applied to positions | Exchange default |
| Max concurrent positions | Maximum open positions | 3 |

### Decision interval

Configurable. Default is every **3–5 minutes**.
- Too frequent → overtrading, higher API costs.
- Too slow → missed opportunities.

### Maximum concurrent positions

Default: **3 positions**. This is a soft limit defined in the AI prompt (see `decision/engine.go:266`), not hard-coded.

---

## 6. Risk limits

### Position limits

- Default max concurrent positions: 3.
- Insufficient balance or margin will prevent new trades.

### Loss limits

- Set reasonable leverage limits.
- Monitor daily loss limits.
- Start with small amounts (100–500 USDT) on testnet first.

### Risk management best practices

- Test on testnet first.
- Gradually increase trading amounts.
- Use subaccounts for additional safety.
- Use the default coin list for beginners.
- Monitor decision logs regularly.

---

## 7. Pre-flight checklist

Before trading real funds:

- [ ] Setup token configured and first account created.
- [ ] Web UI and API bound to `127.0.0.1` (or HTTPS in place for remote access).
- [ ] AI provider configured and reachable.
- [ ] Exchange API keys added with IP whitelist and futures enabled.
- [ ] Binance Position Mode set to Hedge Mode (if using Binance).
- [ ] Trader created with AI model, exchange, and strategy.
- [ ] Risk limits set (leverage, max positions, daily loss).
- [ ] Tested on testnet with small amounts.
- [ ] Decision logs reviewed and AI behaving as expected.

---

## Related documentation

- [FAQ (English)](faq.en.md) — Common questions
- [Troubleshooting Guide](TROUBLESHOOTING.md) — Step-by-step diagnostics
- [Remote access, HTTPS and first-run setup](../getting-started/https.md) — HTTPS and setup token
- [Getting Started (English)](../getting-started/README.md) — Initial setup

---

**Last Updated:** 2026-12-20
