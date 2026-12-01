#!/usr/bin/env node
// Generated wrapper — delegates to dist/cli.mjs audit
import { runCli } from "../../../dist/cli.mjs";

runCli(["audit", ...process.argv.slice(2)]).then((code) => {
  process.exitCode = code;
});
