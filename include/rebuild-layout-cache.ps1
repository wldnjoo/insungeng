$ErrorActionPreference = 'Stop'
$fragments = [ordered]@{}
foreach ($name in 'header-ko', 'footer-ko') {
    $source = Join-Path $PSScriptRoot "$name.html"
    $fragments[$name] = [IO.File]::ReadAllText($source)
}
$json = ConvertTo-Json -InputObject $fragments -Compress
$output = Join-Path $PSScriptRoot 'layout-cache.js'
$utf8 = New-Object System.Text.UTF8Encoding($false)
[IO.File]::WriteAllText($output, "// Generated from the include HTML files by rebuild-layout-cache.ps1.`nwindow.InsungLayoutCache = $json;`n", $utf8)
