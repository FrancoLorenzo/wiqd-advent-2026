# Aster Grounding Test

Optional WIQD-scaffolded Day 7 agent project. **Not provisioned.** The user
chose the parent project's local simulation instead; this deployment is not
required for that exercise. See the parent
[test sheet](../TEST-SHEET.md) and [deployment record](../DEPLOYMENT-STATUS.md).

The initial instructions implement the test contract without embedding the
fixture answers. This is a new agent baseline, not a results-driven refinement.
There is deliberately no knowledge capability until an exact, authorized
SharePoint fixture URL is supplied. Do not deploy this ungrounded scaffold.

Intended target: `dev`, personal test installation only. Copy
`env/.env.dev.example` to `env/.env.dev` when setting up a fresh checkout.
Keep generated environment values and deployment records private.

Before provisioning:

1. Supply the dedicated fixture library/folder URL and upload all three fixtures.
2. Configure `OneDriveAndSharePoint` to that exact URL and no other tenant content,
   using the official schema. Set `discourage_model_knowledge` to true.
3. Confirm `AGENT_SCOPE=personal` in the dev environment, then validate:
   `wiqd plugin validate --mode source --path . --env dev`.
4. Only after scope and access are verified, provision:
   `wiqd plugin provision --path . --env dev`.
5. Save the actual returned Chat install/test link in ignored
   `../evals/runs/`, open it, and run G1-G3 in fresh conversations.

Do not run the separate tenant `publish` workflow or share this test agent.
The scaffold's example.com publisher metadata is development-only.
Source validation is not proof of configured grounding or live behavior.
