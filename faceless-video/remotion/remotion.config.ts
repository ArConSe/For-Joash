import { Config } from '@remotion/cli/config';
import { existsSync } from 'node:fs';

Config.setOverwriteOutput(true);
Config.setConcurrency('100%');
// Cloud sessions already have a browser; elsewhere Remotion downloads its own.
const cloud = '/opt/pw-browsers/chromium_headless_shell';
if (existsSync(cloud)) Config.setBrowserExecutable(cloud);
