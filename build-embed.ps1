<#
.SYNOPSIS
  Gộp index.html, styles.css và script.js thành file google-sites-embed.html duy nhất
  để nhúng trực tiếp vào Google Sites (Full page embed).

.EXAMPLE
  .\build-embed.ps1 -BaseUrl "https://jinozgx-god.github.io/KNM_Porfolio"
  .\build-embed.ps1 -BaseUrl "https://cdn.jsdelivr.net/gh/JinozGX-god/KNM_Porfolio@main"
#>
param(
  [string]$BaseUrl = "https://jinozgx-god.github.io/KNM_Porfolio",
  [string]$OutFile = "google-sites-embed.html"
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not $root) { $root = Get-Location }

$html = [System.IO.File]::ReadAllText((Join-Path $root "index.html"), [System.Text.Encoding]::UTF8)
$css  = [System.IO.File]::ReadAllText((Join-Path $root "styles.css"), [System.Text.Encoding]::UTF8)
$js   = [System.IO.File]::ReadAllText((Join-Path $root "script.js"), [System.Text.Encoding]::UTF8)

$cleanBase = $BaseUrl.TrimEnd('/')

$styleBlock = "<style>`n$css`n  </style>"
$html = [regex]::Replace($html, '<link\s+rel="stylesheet"\s+href="styles\.css(?:\?[^"]*)?"\s*/?>', { param($m) $styleBlock })

if ($cleanBase) {
  $html = $html -replace 'src="assets/', "src=`"$cleanBase/assets/"
  $html = $html -replace 'href="assets/', "href=`"$cleanBase/assets/"
}

$assetBoot = if ($cleanBase) {
  "  <!-- Thay đổi URL gốc nơi host thư mục assets/ (GitHub Pages / domain riêng) nếu cần -->`n  <script>window.PORTFOLIO_ASSET_BASE = `"$cleanBase`";</script>`n"
} else {
  "  <script>window.PORTFOLIO_ASSET_BASE = `"`";</script>`n"
}

$scriptBlock = "$assetBoot  <script>`n$js`n  </script>"
$html = [regex]::Replace($html, '<script\s+src="script\.js(?:\?[^"]*)?"\s*></script>', { param($m) $scriptBlock })

if ($html -notmatch '<style>' -or $html -notmatch 'PORTFOLIO_ASSET_BASE') {
  throw "Failed to inline styles.css or script.js into $OutFile"
}

$outPath = Join-Path $root $OutFile
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($outPath, $html, $utf8NoBom)

$sizeKb = [math]::Round((Get-Item $outPath).Length / 1KB, 1)
Write-Host "Generated $OutFile ($sizeKb KB) with BaseUrl='$cleanBase'"
