# GitHub Pages 배포 스크립트 (gh-pages 브랜치 방식)
#
# 사용법:
#   powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1
#
# 동작:
#   1) BASE_PATH=/<repo-name> 으로 정적 export (out/)
#   2) out/ 내용을 임시 디렉터리로 복사
#   3) gh-pages 브랜치로 force push

param(
  [string]$Repo = "hongsy41-netizen/trip-dashboard",
  [string]$RepoName = "trip-dashboard"
)

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$tmp = Join-Path $env:TEMP "td-pages-deploy"

Push-Location $root
try {
  Write-Host "==> build (BASE_PATH=/$RepoName)"
  $env:BASE_PATH = "/$RepoName"
  $env:NEXT_TELEMETRY_DISABLED = "1"
  npm run build
  if ($LASTEXITCODE -ne 0) { throw "build failed" }

  if (Test-Path $tmp) { Remove-Item -LiteralPath $tmp -Recurse -Force }
  New-Item -ItemType Directory -Force -Path $tmp | Out-Null

  Write-Host "==> stage static output"
  Copy-Item -Path (Join-Path $root "out\*") -Destination $tmp -Recurse -Force
  Copy-Item -LiteralPath (Join-Path $root "out\.nojekyll") -Destination $tmp -Force

  Push-Location $tmp
  try {
    git init -q -b gh-pages
    git add -A
    $stamp = Get-Date -Format "yyyy-MM-dd HH:mm"
    git commit -q -m "deploy: static export $stamp"
    git remote add origin "https://github.com/$Repo.git"
    Write-Host "==> push gh-pages"
    git push -f origin gh-pages
    if ($LASTEXITCODE -ne 0) { throw "push failed" }
  }
  finally {
    Pop-Location
  }

  Write-Host "==> done: https://$($Repo.Split('/')[0]).github.io/$RepoName/"
}
finally {
  Pop-Location
}
