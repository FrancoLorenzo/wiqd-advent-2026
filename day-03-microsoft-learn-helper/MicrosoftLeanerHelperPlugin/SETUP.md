# Personal Cowork development setup

The `cowork` directory contains the Microsoft 365 version of Microsoft Learn
Helper. It references the same public Learn MCP endpoint as the CLI plugin.
The checked-in skill and tool descriptions contain no account credentials.

## Provision your own instance

1. Use a Microsoft 365 account with the required development and Copilot
   access, and install Microsoft 365 Agents Toolkit.
2. Copy `cowork\env\.env.local.example` to `cowork\env\.env.local`.
   Use the equivalent `dev` template if provisioning that environment.
3. Open `cowork` as the project directory in the toolkit. Review its
   `appPackage\manifest.json`, including the development-only publisher
   name, website, privacy, and terms placeholders.
4. Run **Provision** for your chosen environment. `AGENT_SCOPE=personal`
   requests a personal development deployment; keep the resulting IDs
   and install links in your ignored local files.
5. Open your own provisioned instance and follow [TEST-SHEET.md](TEST-SHEET.md).

Provisioning creates resources in your Microsoft 365 environment. The
separate publish workflow targets the tenant catalog; it is not required
for this personal sample and should only be used with appropriate authorization.

## Refresh the public tool descriptions

From the plugin root, with the test dependencies installed:

```powershell
npm run capture:tools
```

This contacts the public Microsoft Learn MCP endpoint and overwrites
`cowork\appPackage\tools\microsoft-learn.json` with the three discovered
tool descriptions. Review any changes before committing.

## Evidence

`npm test` exercises the endpoint directly; it does not prove that the Cowork
host invoked the tools. The test sheet provides separate manual acceptance
criteria. No private deployment link or recorded Cowork result is included.
