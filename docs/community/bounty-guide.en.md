# 📝 How to Post Integration Tasks (Bounty) on GitHub

> 📝 Translator's note: This file is the English translation of `bounty-guide.md`. When editing, please keep both files in sync.

## 🎯 Posting Steps

### Method 1: Create a GitHub Issue directly (recommended)

1. **Visit the project Issues page**
   ```
   https://github.com/NoFxAiOS/nofx/issues
   ```

2. **Click the "New Issue" button**

3. **Select "Feature Request" template** (if available)

4. **Fill in the Issue content**

#### Hyperliquid Integration Issue:

```markdown
Title: [BOUNTY] Integrate Hyperliquid Exchange Support 🚀

Content: Copy all content from INTEGRATION_BOUNTY_HYPERLIQUID.md
```

#### Aster Integration Issue:

```markdown
Title: [BOUNTY] Integrate Aster Exchange Support 🚀

Content: Copy all content from INTEGRATION_BOUNTY_ASTER.md
```

5. **Add labels**
   - `enhancement` - new feature
   - `bounty` - bounty task
   - `help wanted` - help needed
   - `good first issue` - suitable for beginners (if applicable)

6. **Click "Submit new issue"**

---

### Method 2: Use GitHub CLI (for command-line users)

```bash
# Install GitHub CLI (if not installed yet)
brew install gh  # macOS
# or visit https://cli.github.com/

# Log in
gh auth login

# Create Hyperliquid integration Issue
gh issue create \
  --title "[BOUNTY] Integrate Hyperliquid Exchange Support 🚀" \
  --body-file INTEGRATION_BOUNTY_HYPERLIQUID.md \
  --label "enhancement,bounty,help wanted"

# Create Aster integration Issue
gh issue create \
  --title "[BOUNTY] Integrate Aster Exchange Support 🚀" \
  --body-file INTEGRATION_BOUNTY_ASTER.md \
  --label "enhancement,bounty,help wanted"
```

---

## 💰 Setting the bounty amount

### Option 1: Directly in the GitHub Issue description

Write at the top of the Issue:

```markdown
## 💰 Bounty Reward
- **$500 USD** for complete Hyperliquid integration
- **Bonus $200** for websocket real-time data support
- **Bonus $100** for comprehensive tests and docs
```

### Option 2: Use bounty platforms

**Gitcoin Bounties**
- Website: https://gitcoin.co/
- Supports cryptocurrency payments
- Steps:
  1. Create a Gitcoin account
  2. Click "Post a Bounty"
  3. Link to your GitHub Issue
  4. Set reward amount and conditions

**Bountysource**
- Website: https://www.bountysource.com/
- Supports fiat and cryptocurrency
- Steps:
  1. Import GitHub Issue
  2. Set bounty amount
  3. Hold funds until completed

**IssueHunt**
- Website: https://issuehunt.io/
- Focused on open source projects
- Steps:
  1. Connect GitHub repository
  2. Set bounty for a specific Issue
  3. Automatic payment after contributor completes

---

## 📢 Promoting your Bounty

### 1. Social media

**Twitter/X:**
```
🚀 $500 Bounty! 🚀

Looking for devs to integrate Hyperliquid exchange into NOFX AI Trading System

✅ Add perpetual contracts support
✅ Unified API interface
✅ Full testing & docs

Issue: [GitHub link]
Details: [Details link]

#Bounty #OpenSource #Crypto #Trading
```

**Telegram:**
- Post in the NOFX developer community: https://t.me/nofx_dev_community
- Share in related developer groups

### 2. Developer communities

**Reddit:**
- r/CryptoCurrency
- r/algotrading
- r/opensource
- r/forhire

**Discord:**
- Related cryptocurrency trading communities
- Developer channels

### 3. Developer platforms

**Dev.to / Hashnode:**
Write a blog post:
- Introduce the project
- Explain integration requirements
- Show bounty rewards
- Link to GitHub Issue

---

## 📋 Issue management best practices

### 1. Reply promptly
- Reply to all questions within 24 hours
- Provide clear technical guidance
- Encourage potential contributors

### 2. Update progress
Update the Issue regularly, explaining:
- Current progress
- Existing contributors
- Remaining work
- Deadline (if any)

### 3. Set milestones
```markdown
## 📅 Milestones

**Phase 1 (Week 1-2):** API Wrapper
- [ ] Basic API integration
- [ ] Account & position fetching

**Phase 2 (Week 3):** Trading Functions
- [ ] Order execution
- [ ] Position management

**Phase 3 (Week 4):** Testing & Docs
- [ ] Comprehensive tests
- [ ] Documentation updates
```

### 4. Review PRs
When someone submits a Pull Request:
- Perform code review promptly
- Provide constructive feedback
- Test whether the feature works
- Pay the bounty promptly after merge

---

## ⚠️ Notes

### Legal & compliance
- ✅ Clearly state this is an open source contribution, not an employment relationship
- ✅ Ensure contributors agree to the AGPL-3.0 License
- ✅ Retain final merge authority

### Fund management
- ✅ Use escrow services (Gitcoin, Bountysource)
- ✅ Specify payment terms in the Issue
- ✅ Pay promptly after completion

### Quality control
- ✅ Require code review
- ✅ Must have test coverage
- ✅ Must have documentation updates
- ✅ Do not break existing functionality

---

## 📞 Need help?

- **GitHub Issues**: https://github.com/NoFxAiOS/nofx/issues
- **Telegram**: https://t.me/nofx_dev_community
- **Twitter/X**: [@Web3Tinkle](https://x.com/Web3Tinkle)

---

**Good luck recruiting great developers!** 🎉
