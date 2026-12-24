#!/bin/bash
# 把目前的 main 打包後推到 gh-pages 分支（GitHub Pages 公開版）。更新公開版前要先得到委託人同意。
# Builds main and pushes it to the gh-pages branch. Ask the client before running it.
# --local 只打包到指定資料夾，不推送 / build into a folder without pushing
set -euo pipefail
cd "$(dirname "$0")/.."
[ -z "$(git status --porcelain)" ] || [ "${1:-}" = "--local" ] || { echo "有未提交的改動，先 commit"; exit 1; }
grep -q '^VITE_LEAD_URL=https' .env.pages.local && grep -q '^VITE_LEAD_TOKEN=.' .env.pages.local || { echo '缺 .env.pages.local，見 docs/LEAD_CAPTURE_SETUP.md'; exit 1; }
npx tsc -b
out="${2:-$(mktemp -d)}"; mkdir -p "$out"
npx vite build --mode pages --outDir "$out" --emptyOutDir; touch "$out/.nojekyll"
# 預覽期間不讓搜尋引擎收錄；正式網域上線時拿掉 / keep the preview out of search results
sed -i.bak 's#<meta charset="UTF-8" />#<meta charset="UTF-8" /><meta name="robots" content="noindex" />#' "$out/index.html" && rm "$out/index.html.bak"
grep -q noindex "$out/index.html"
[ "${1:-}" = "--local" ] && { echo "$out"; exit 0; }
# 保留 GitHub Pages 的自訂網域設定（CNAME 檔），不然每次發布都會洗掉 / keep the custom domain
git fetch -q origin gh-pages
if git cat-file -e FETCH_HEAD:CNAME 2>/dev/null; then git show FETCH_HEAD:CNAME > "$out/CNAME"; echo "網域：$(cat "$out/CNAME")"; fi
url=$(git remote get-url origin); src=$(git rev-parse --short HEAD); name=$(git config user.name); mail=$(git config user.email)
cd "$out"; git init -q -b gh-pages; git add -A
git -c user.name="$name" -c user.email="$mail" commit -q -m "Publish $src" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
git push --force "$url" gh-pages:gh-pages
