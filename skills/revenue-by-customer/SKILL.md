---
name: "revenue-by-customer"
description: "Rank the customers a workspace billed in one period, read off the invoices it issued, net of tax, over Well's MCP financial graph. Any window works. It answers first from the invoices Well holds: when Well cannot place the side of an invoice, it lists the largest invoices of the period on both sides, ranks no customer, and asks nothing about a company. The lifetime value branch ranks customers by revenue LTV: average order value x monthly purchase frequency x expected lifespan, measured over up to five years of issued invoices and drawn as a bar chart, with no margin applied. Use for \"top clients\", \"revenue by customer\", \"our best customers\" or lifetime value per client."
license: PolyForm-Perimeter-1.0.0
---

# Revenue by customer

The instructions for this skill are served by Well's MCP server, so they are always current. This file only loads them.

1. Check that `well_*` tools are in your toolset. If none are, tell the user to add the Well MCP connector (https://api.wellapp.ai/v1/mcp) and stop.
2. Call `well_get_skill({ skill: "revenue-by-customer" })` and follow the returned document exactly. It is the authoritative instruction set; do not substitute your own plan for it.
3. When the document tells you to run another Well skill, load it the same way, with `well_get_skill`, at the moment the document says to.
4. If the tool returns `success: false` or an error, tell the user the instructions are temporarily unavailable and stop. Do not improvise from memory.
