// scripts/gen-ids.mjs — chạy: node scripts/gen-ids.mjs
import { readFileSync, writeFileSync } from "node:fs";
const cat = JSON.parse(readFileSync("major_catalog.json", "utf8"));
const groups = {};
for (const m of cat.majors) (groups[m.nhom_nganh] ??= []).push(m);
let md = `<!-- FILE SINH TỰ ĐỘNG TỪ major_catalog.json — KHÔNG SỬA TAY -->\n`;
md += `# major_ids.md — Bảng ID ngành chuẩn (catalog v${cat.catalog_version}, ${cat.updated_at})\n\n`;
for (const [g, ms] of Object.entries(groups)) {
  md += `## ${g} (${ms.length})\n\n| ID | Tên chuẩn | Tên khác | Trạng thái |\n|---|---|---|---|\n`;
  for (const m of ms) md += `| \`${m.id}\` | ${m.ten_chuan} | ${m.cac_ten_khac.join(", ")} | ${m.trang_thai} |\n`;
  md += `\n`;
}
writeFileSync("major_ids.md", md);
console.log(`Đã sinh major_ids.md — ${cat.majors.length} ngành.`);
