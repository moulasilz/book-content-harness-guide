param(
  [int]$Port = 3004,
  [switch]$NoOpen
)

$ErrorActionPreference = 'Stop'
$DeckDir = (Resolve-Path $PSScriptRoot).Path
$PluginCli = Join-Path $env:USERPROFILE '.gemini\config\plugins\hyperframes\skills\hyperframes\scripts\plugin-cli.mjs'

if (-not (Test-Path $PluginCli)) {
  throw "HyperFrames plugin CLI not found at: $PluginCli"
}

$cliArgs = @($PluginCli, 'present', $DeckDir, '--port', "$Port")
if ($NoOpen) {
  $cliArgs += '--no-open'
}

Write-Host "Starting HyperFrames Training Deck on http://localhost:$Port ..." -ForegroundColor Cyan
Write-Host "Nhan P (hoac bam nut Present) de mo tab Audience trinh chieu!" -ForegroundColor Green
& node @cliArgs
