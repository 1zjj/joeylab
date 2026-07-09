from pathlib import Path
import csv

ROOT = Path.cwd()
PUBLIC = ROOT / "public"
SRC = ROOT / "src"

MEDIA_EXTS = {
    ".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg",
    ".mp4", ".mov", ".webm", ".m4v"
}

CODE_EXTS = {
    ".ts", ".tsx", ".js", ".jsx", ".vue", ".css", ".scss",
    ".html", ".json", ".md"
}

def human_size(num: int) -> str:
    units = ["B", "KB", "MB", "GB"]
    size = float(num)
    for unit in units:
        if size < 1024 or unit == units[-1]:
            return f"{size:.1f} {unit}" if unit != "B" else f"{int(size)} B"
        size /= 1024

media_files = sorted(
    p for p in PUBLIC.rglob("*")
    if p.is_file() and p.suffix.lower() in MEDIA_EXTS
)

code_files = []
if SRC.exists():
    code_files.extend(
        p for p in SRC.rglob("*")
        if p.is_file() and p.suffix.lower() in CODE_EXTS
    )

for extra in ["index.html", "package.json", "vite.config.ts"]:
    p = ROOT / extra
    if p.exists():
        code_files.append(p)

code_texts = []
for p in code_files:
    try:
        code_texts.append((p, p.read_text(encoding="utf-8", errors="ignore")))
    except Exception:
        pass

rows = []
total_size = 0
used_size = 0
unused_size = 0

for media in media_files:
    size = media.stat().st_size
    total_size += size

    rel_public = media.relative_to(PUBLIC).as_posix()
    rel_root = media.relative_to(ROOT).as_posix()
    basename = media.name

    refs = []

    for code_file, text in code_texts:
        # Exact path references are reliable.
        if rel_public in text or rel_root in text:
            refs.append(code_file.relative_to(ROOT).as_posix())
            continue

        # Basename-only match is weaker, but useful for catching imports or CSS references.
        if basename in text:
            refs.append(code_file.relative_to(ROOT).as_posix())

    used = len(refs) > 0

    if used:
        used_size += size
    else:
        unused_size += size

    rows.append({
        "status": "USED" if used else "UNUSED",
        "type": media.suffix.lower().replace(".", ""),
        "size_bytes": size,
        "size": human_size(size),
        "path": rel_root,
        "referenced_by": "; ".join(sorted(set(refs))),
    })

rows_sorted = sorted(rows, key=lambda r: (r["status"], r["path"]))

with open("media_inventory.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(
        f,
        fieldnames=["status", "type", "size", "size_bytes", "path", "referenced_by"]
    )
    writer.writeheader()
    writer.writerows(rows_sorted)

unused = [r for r in rows_sorted if r["status"] == "UNUSED"]

with open("media_unused.txt", "w", encoding="utf-8") as f:
    for r in unused:
        f.write(r["path"] + "\n")

by_type = {}
for r in rows:
    by_type.setdefault(r["type"], {"count": 0, "bytes": 0, "used_count": 0, "used_bytes": 0})
    by_type[r["type"]]["count"] += 1
    by_type[r["type"]]["bytes"] += r["size_bytes"]
    if r["status"] == "USED":
        by_type[r["type"]]["used_count"] += 1
        by_type[r["type"]]["used_bytes"] += r["size_bytes"]

summary_lines = []
summary_lines.append("# Media Inventory Summary\n")
summary_lines.append(f"- Total media files: {len(rows)}")
summary_lines.append(f"- Total media size: {human_size(total_size)}")
summary_lines.append(f"- Used media size: {human_size(used_size)}")
summary_lines.append(f"- Unused media size: {human_size(unused_size)}")
summary_lines.append(f"- Unused files: {len(unused)}\n")

summary_lines.append("## By type\n")
for t, info in sorted(by_type.items()):
    summary_lines.append(
        f"- {t}: {info['count']} files, {human_size(info['bytes'])} total; "
        f"used {info['used_count']} files, {human_size(info['used_bytes'])}"
    )

summary_lines.append("\n## Unused candidates\n")
if unused:
    for r in unused:
        summary_lines.append(f"- {r['path']} — {r['size']}")
else:
    summary_lines.append("- None")

Path("media_inventory_summary.md").write_text("\n".join(summary_lines), encoding="utf-8")

print("\n".join(summary_lines))
print("\nGenerated:")
print("- media_inventory.csv")
print("- media_unused.txt")
print("- media_inventory_summary.md")
