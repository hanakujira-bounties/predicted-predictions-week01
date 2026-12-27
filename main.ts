// Sandbox entrypoint: copy PREDICTED.json to /output (only scored artifact).
import { copyFileSync, mkdirSync } from 'node:fs';
mkdirSync('/output', { recursive: true });
copyFileSync(new URL('./PREDICTED.json', import.meta.url), '/output/PREDICTED.json');
