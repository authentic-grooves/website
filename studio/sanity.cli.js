// Settings for the sanity command line. No studio hostname or appId here: the maintainer picks the hostname the
// first time he runs `sanity deploy`. autoUpdates lets the hosted Studio take Sanity's fixes without a redeploy
// (https://www.sanity.io/docs/cli-reference/cli-config, "deployment"), in line with docs/design.md, "What counts as
// working": nothing needs routine maintenance.
import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: { projectId: 'lqlc3564', dataset: 'production' },
  deployment: { autoUpdates: true },
});
