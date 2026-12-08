---
name: "missing-receipts"
description: "Find invoices with no source document, hand a missing receipt to a browser skill or the Chrome extension, draft a vendor email for a picked transaction, and match a receipt photo or PDF to its payment. This is a WRITE flow: it attaches a receipt only to the payment the user picks and sends no vendor email the person did not confirm. Use to find a missing receipt for a bank debit or match a receipt photo or PDF to its payment."
license: PolyForm-Perimeter-1.0.0
---

# Missing receipts

The instructions for this skill are served by Well's MCP server, so they are always current. This file only loads them.

1. Check that `well_*` tools are in your toolset. If none are, tell the user to add the Well MCP connector (https://api.wellapp.ai/v1/mcp) and stop.
2. Call `well_get_skill({ skill: "missing-receipts" })` and follow the returned document exactly. It is the authoritative instruction set; do not substitute your own plan for it.
3. When the document tells you to run another Well skill, load it the same way, with `well_get_skill`, at the moment the document says to.
4. If the tool returns `success: false` or an error, tell the user the instructions are temporarily unavailable and stop. Do not improvise from memory.
