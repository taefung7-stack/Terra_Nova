#!/usr/bin/env node
/* 푸터 왼쪽 하단에 "TED" 표시 (사용자 요청 2026-11-30)
 * 공용 builder/build.mjs(v1.0 LOCKED)는 hide_brand 면 푸터를 비워 두므로, 빌드 직후 이 폴더 HTML 만 바꾼다.
 * 순서: build → _brand → pdf.  두 번 돌려도 안전하다. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const p = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist', '1.html');
const out = fs.readFileSync(p, 'utf8').replace(/<span class="brand">[^<]*<\/span>/g, '<span class="brand">TED</span>');
const marked = (out.match(/<span class="brand">TED<\/span>/g) || []).length;
const pages = (out.match(/<section class="page"/g) || []).length;
if (!pages || marked !== pages) { console.error(`❌ TED ${marked}곳 ≠ ${pages}쪽`); process.exit(1); }
fs.writeFileSync(p, out);
console.log(`✓ 푸터 TED — ${marked}곳 / ${pages}쪽`);
