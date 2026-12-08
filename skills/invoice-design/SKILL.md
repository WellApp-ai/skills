---
name: "invoice-design"
description: "Choose how one invoice prints: its design, the ink it is set in, the language it speaks, and which of the workspace's own notes, tax rate and payment means it carries, writing only what the user picks. This is a WRITE flow: the gallery writes the pick itself when the user presses Apply, and nothing is sent to a customer. The Show branch only reads: the design card of one invoice, with Well's eight designs each drawn with the real invoice inside it. The Reuse branch turns one of the user's invoices into the workspace's invoice design, saved only when the user keeps it. Needs a connected Well workspace and an invoice. Use to pick, change, reuse or keep an invoice's look or colours; not to create (draft-invoice)."
license: PolyForm-Perimeter-1.0.0
---

# Invoice design

The instructions for this skill are served by Well's MCP server, so they are always current. This file only loads them.

1. Check that `well_*` tools are in your toolset. If none are, tell the user to add the Well MCP connector (https://api.wellapp.ai/v1/mcp) and stop.
2. Call `well_get_skill({ skill: "invoice-design" })` and follow the returned document exactly. It is the authoritative instruction set; do not substitute your own plan for it.
3. When the document tells you to run another Well skill, load it the same way, with `well_get_skill`, at the moment the document says to.
4. If the tool returns `success: false` or an error, tell the user the instructions are temporarily unavailable and stop. Do not improvise from memory.
