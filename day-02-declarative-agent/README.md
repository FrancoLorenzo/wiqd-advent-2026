# Declarative Agent Explainer

My project for [Day 2: Your first agent, live in Copilot](https://themanifest.dev/collections/advent-2026/day-02).

A focused agent that explains Microsoft 365 Copilot declarative agents using
two short sections: **Explanation** and **Practical example**. It has no
configured actions, tools, or organizational knowledge sources.

## Files

| File | Purpose |
| --- | --- |
| `appPackage/declarativeAgent.json` | Agent instructions and conversation starters |
| `appPackage/manifest.json` | Microsoft 365 app metadata |
| `m365agents.yml` and `m365agents.local.yml` | Provisioning and publishing workflows |
| `evals/prompts.json` | In-scope and out-of-scope acceptance prompts |
| `evals/instruction-change-v2.diff` | Instruction refinement from a 120-word limit to a tighter 90-word target |

The evaluation prompts retain the original 120-word acceptance ceiling;
the current agent instructions target 90 words. Captured responses and
deployment records are not included.

## Try it yourself

Use Microsoft 365 Agents Toolkit and a Microsoft 365 account with the
required Copilot and developer access.

1. Copy `env\.env.local.example` to `env\.env.local`, or the equivalent
   `dev` template for that environment. Keep populated files local.
2. Open this directory in VS Code with Microsoft 365 Agents Toolkit.
3. Review the manifest's development-only publisher URLs and metadata.
4. Run **Provision** for your chosen environment, then launch
   **Preview in Copilot (Edge)** or **Preview in Copilot (Chrome)**.

The template sets `AGENT_SCOPE=personal`. Provisioning creates resources in
your own environment. The separate publish workflow targets the tenant
catalog; do not run it unless that distribution is intentional and authorized.
