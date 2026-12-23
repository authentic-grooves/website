// Settings for the sanity command line. appId is the hosted Studio at authentic-grooves.sanity.studio, which Sanity
// assigned at the maintainer's first `sanity deploy` on 22 December 2026, so later deploys go to the same Studio
// without asking for a hostname. It names the Studio and grants nothing; signing in still needs a Sanity account
// (https://www.sanity.io/docs/studio/deployment, "Host with Sanity"). autoUpdates lets the hosted Studio take Sanity's
// fixes without a redeploy (https://www.sanity.io/docs/cli-reference/cli-config, "deployment"), in line with
// docs/design.md, "What counts as working": nothing needs routine maintenance.
import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: { projectId: 'lqlc3564', dataset: 'production' },
  deployment: { appId: 'ssuyht5xq9szpi1xw8ncn1uz', autoUpdates: true },
});
