# 远程访问、HTTPS 和首次运行设置

NOFX 提供纯 HTTP。通过纯 HTTP，你的登录密码、会话令牌和交易所 API 密钥在网络路径上任何人都可读取。因此所有 Compose 文件都将 Web UI 和 API 发布在 `127.0.0.1` 仅。选择以下两个选项之一用于远程访问；不要将端口 3000 或 8080 发布到公共接口。

## 选项 1：SSH 隧道（无需域名）

```bash
ssh -N -L 3000:127.0.0.1:3000 user@your-server
```

然后在你自己的机器上打开 `http://127.0.0.1:3000`。流量由 SSH 加密。

## 选项 2：带自动证书的 HTTPS

你需要一个 DNS 指向服务器的域名，并且端口 80 和 443 可从互联网访问。

```bash
echo "NOFX_DOMAIN=nofx.example.com" >> .env
echo "CORS_ALLOWED_ORIGINS=https://nofx.example.com" >> .env
docker compose -f docker-compose.prod.yml -f docker-compose.https.yml up -d
```

`docker-compose.https.yml` 添加一个 Caddy 容器，它获取并续期 Let's Encrypt 证书，并通过内部 Compose 网络转发到 NOFX 前端。保持 `NOFX_BIND_ADDRESS=127.0.0.1`。

如果你使用自己的反向代理，请在那里终止 TLS 并转发到 `127.0.0.1:3000`。除非你的代理直接连接到 API 容器，否则保持 `NOFX_TRUSTED_PROXIES` 为空，并且永远不要列出非受信客户端可以连接的网络。

`TRANSPORT_ENCRYPTION` 仅加密选定的 API 密钥字段。它不保护密码或会话令牌，且不是 HTTPS 的替代品。

## 首次运行设置令牌

创建第一个账户的人拥有该实例。创建账户需要设置令牌，因此仅到达端口不足以占领一个全新实例。

- 默认情况下，服务器在启动时生成随机令牌，并在没有账户存在时将其打印到日志：

  ```bash
  docker compose logs nofx | grep "Setup token"
  ```

  `install.sh` 在安装结束时打印它。原生二进制将其打印到控制台。
- 要自行选择，请在首次启动前设置 `NOFX_SETUP_TOKEN`（16 字符或更长）。在配置变量前部署的平台（如 Railway）上使用此选项。

在注册页面将令牌与你的电子邮件和密码一起输入。一旦账户存在，令牌将被忽略。生成的令牌在账户存在前每次重启都会变化。

## 登录限制

登录尝试按来源地址限制，失败的尝试也按账户限制：10 次失败尝试后，每分钟进一步尝试一次。如果你被锁定，等待一分钟，或在主机上使用 `nofx reset-password` 重置密码。
