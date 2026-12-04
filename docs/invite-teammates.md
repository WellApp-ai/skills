<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/brand/well-logo-white.svg">
    <img src="../assets/brand/well-logo-black.svg" alt="Well" width="180">
  </picture>
</p>

# Invite teammates

**Get your teammates into the workspace, without leaving the conversation.**

## What it does

Ask to add a teammate and this skill reads who you can invite, shows Well's invite card, and sends the invitations. Out of the box the card offers the people Well detected who hold no membership yet. When the workspace owner is on a corporate email domain, they are the people who share it; when the owner is on a personal address, they are the people Well has seen in several of the workspace's connected tools. A close-books or fetch-missing-invoices flow can hand it a specific set of people instead — the owners it just assigned — so anyone still waiting on an invitation can open their task. Each card row carries a checkbox and a state chip (`has access` or `invited`), and the card adds a contact search with email chips, a role select (admin or member), and a target picker (this workspace or a workspace group). Ticking who to invite, picking a role and a target, and clicking Send invitations creates the memberships and sends the invitation emails. Several invitations go in one send, each address reports its own result, and an address that already has access is refused rather than downgraded. It invites people only — it assigns no work and sets no accounting data.

## Required data in Well

- **A Well workspace** (required). Memberships belong to a workspace, so the workspace is pinned first.

## FAQ

**Q: Who does it offer by default?**
A: When the workspace owner is on a corporate email domain, the people who share it and hold no membership yet. When the owner is on a personal address, the people Well has seen in several of the workspace's connected tools who hold no membership yet. A calling flow can hand it a specific set instead.

**Q: What happens to someone who already has access?**
A: They are left off the send. An invitation that is only pending is re-issued instead, which is what lets that person in.

**Q: Which roles can I give?**
A: Admin or member, and the invitation can target this workspace or a workspace group you belong to.

**Q: Can I get an invitation link instead of an email?**
A: Yes, in Well, in Claude and on WhatsApp alike. Ask for the invitation link and Well gives your own invite link at once, with how many friends it still lets in, then offers the workspace link instead. Your own link lets a friend open their own account on Well, with their own workspace. The workspace link lets people join your workspace as a member: Well asks which workspace when you have several. That link works for several people and stops opening seven days after it was made, and you can ask Well to stop it sooner. A link never makes an admin: to make someone an admin, invite them by email instead. An owner or admin of a company workspace can ask for it; a demo workspace and your own personal space give none.

**Q: Can I get a link for one person only?**
A: Yes. Name the teammate and give their email address. Well creates the invitation for that address without emailing it and gives you its link. That link works once and does not expire, and a new link replaces any earlier one for that address. It is made out to that address: only the invited address can accept it.

**Q: Can I invite someone with a mobile number and no email?**
A: Yes. Give the number and the role, admin or member. Well creates the seat in your workspace for that number and gives you its invitation link. You send the link to that number, by WhatsApp or SMS. The teammate joins by writing to Well on WhatsApp from that number: the number proves who it is, and that message is their consent. This is for a number not yet linked to Well; a person whose number is already linked to Well is invited by email instead, and accepts it from that address. The invitation works for seven days.

**Q: What if I say "later" or "no" to a suggestion?**
A: Well remembers it in Well, in Claude, in ChatGPT and on WhatsApp alike. After "later" or a first "no" the person is not suggested again for 30 days; after a second "no" they are never suggested again. Well suggests a teammate on its own at most once every 30 days. On WhatsApp it can send one list of up to 10 colleagues instead: the first list goes out once, then a new list only when a colleague no earlier list named appears, at most once every 30 days.

---

## Installation

The file under `skills/invite-teammates/SKILL.md` is a shell: it carries the skill's name and description, and loads the instructions from Well's MCP server with `well_get_skill` when the skill runs. Install it once; it never goes stale.

### Claude Code

```
/plugin marketplace add WellApp-ai/skills
/plugin install well-skills@wellapp
```

### Codex CLI

```bash
codex plugin marketplace add WellApp-ai/skills
codex plugin add well-skills@wellapp
```

### Claude Desktop

[⬇ Install invite-teammates](https://github.com/WellApp-ai/skills/raw/main/dist/invite-teammates.skill) and open the downloaded file. Desktop installs the skill straight away, with nothing to unzip.

### Assisted by AI

Paste this into any AI agent (Claude, Codex, Cursor, OpenCode, and others):

```
Install the following official skill from Well. Instructions:

1. Fetch this file:
    https://raw.githubusercontent.com/WellApp-ai/skills/refs/heads/main/skills/invite-teammates/SKILL.md
2. Save it as a file named exactly "SKILL.md" inside a folder named "invite-teammates". No prefix, no suffix.
3. Install this skill.
4. If the MCP server https://api.wellapp.ai/v1/mcp is not connected: suggest it to the user and explain how to add a new MCP server in this tool.
```

### Advanced

Install directly from **[skills.sh/wellapp-ai](https://www.skills.sh/wellapp-ai)**:

```bash
npx skills add wellapp-ai/skills --skill invite-teammates
```

Whatever the host, the skill needs the Well MCP server at `https://api.wellapp.ai/v1/mcp`. You'll be asked to sign in to Well the first time it needs your data.

---

[← Back to all skills](../README.md#available-skills)

<p align="center">
  <img src="https://wellapp.ai/images/badges/soc2.avif" alt="SOC 2 Type I" height="40">
  <img src="https://wellapp.ai/images/badges/gdpr.avif" alt="GDPR Compliant" height="40">
</p>

<p align="center">
    <sub><b>Well is SOC-2 Type I and GDPR Compliant</b></sub>
</p>
