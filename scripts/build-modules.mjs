#!/usr/bin/env node
/**
 * Build each standalone English module in `modules/{slug}/` and copy its
 * production output into `public/modules/{slug}/`, where the main Next.js
 * app serves it as static files.
 *
 * These modules are self-contained Vite + React apps delivered by content
 * authors. We do NOT modify them here — we just install, build and copy.
 *
 * Usage:
 *   node scripts/build-modules.mjs            # build all modules
 *   node scripts/build-modules.mjs grammar    # build just one
 *
 * Each module is built with `--base=/modules/{slug}/` so assets resolve
 * correctly when served under the public subpath — even modules whose own
 * vite config does not set a base path.
 */

import { spawnSync } from "node:child_process";
import { readdirSync, statSync, existsSync, rmSync, mkdirSync, cpSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(here, "..");
const modulesDir = join(projectRoot, "modules");
const publicModulesDir = join(projectRoot, "public", "modules");

function run(cmd, args, cwd) {
  const r = spawnSync(cmd, args, { cwd, stdio: "inherit", env: process.env });
  if (r.status !== 0) {
    throw new Error(`\`${cmd} ${args.join(" ")}\` failed in ${cwd}`);
  }
}

function listModules() {
  if (!existsSync(modulesDir)) return [];
  return readdirSync(modulesDir).filter((name) => {
    const full = join(modulesDir, name);
    return statSync(full).isDirectory() && existsSync(join(full, "package.json"));
  });
}

function buildOne(slug) {
  const src = join(modulesDir, slug);
  const dist = join(src, "dist");
  const out = join(publicModulesDir, slug);

  console.log(`\n==> ${slug}`);

  if (!existsSync(join(src, "node_modules"))) {
    console.log("    installing dependencies...");
    run("npm", ["install", "--no-audit", "--no-fund", "--loglevel=error"], src);
  } else {
    console.log("    node_modules present — skipping install");
  }

  if (existsSync(dist)) rmSync(dist, { recursive: true, force: true });
  console.log(`    building (base=/modules/${slug}/)...`);
  // Pass --base through to vite so the built HTML/JS resolve under /modules/{slug}/.
  // `npm run build -- --base=...` forwards the flag to the vite CLI.
  run("npm", ["run", "build", "--silent", "--", `--base=/modules/${slug}/`], src);

  if (!existsSync(dist)) throw new Error(`No dist/ produced for ${slug}`);
  if (existsSync(out)) rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  cpSync(dist, out, { recursive: true });
  console.log(`    copied to public/modules/${slug}/`);
}

const argv = process.argv.slice(2);
const only = argv.filter((a) => !a.startsWith("-"));
const slugs = only.length ? only : listModules();
if (slugs.length === 0) {
  console.log("No modules found in modules/. Nothing to build.");
  process.exit(0);
}

console.log(`Building ${slugs.length} module(s): ${slugs.join(", ")}`);
if (!existsSync(publicModulesDir)) mkdirSync(publicModulesDir, { recursive: true });

for (const slug of slugs) {
  try {
    buildOne(slug);
  } catch (err) {
    console.error(`ERROR building ${slug}: ${err.message}`);
    process.exitCode = 1;
  }
}

console.log("\nDone.");
