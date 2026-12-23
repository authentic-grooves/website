// The Studio editors sign in to. The project ID and dataset are not secret.
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './schemaTypes/index.js';

export default defineConfig({
  name: 'default',
  title: 'Authentic: Grooves',
  projectId: 'lqlc3564',
  dataset: 'production',
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
