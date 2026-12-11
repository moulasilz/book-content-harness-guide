param(
  [int]$Port = 3005,
  [switch]$NoOpen
)

$ErrorActionPreference = 'Stop'
$DeckDir = (Resolve-Path $PSScriptRoot).Path
$PluginCli = Join-Path $env:USERPROFILE '.gemini\config\plugins\hyperframes\skills\hyperframes\scripts\plugin-cli.mjs'

Write-Host "Starting HyperFrames Zero-to-AI Beginner Deck on http://localhost:$Port ..." -ForegroundColor Cyan
Write-Host "Nhan P (hoac bam nut Present) de mo tab Audience trinh chieu!" -ForegroundColor Green

if (Test-Path $PluginCli) {
  $cliArgs = @($PluginCli, 'present', $DeckDir, '--port', "$Port")
  if ($NoOpen) {
    $cliArgs += '--no-open'
  }
  & node @cliArgs
  exit $LASTEXITCODE
}

$npxCmd = 'npx.cmd'
$cliArgs = @('--yes', 'hyperframes@0.9.70', 'present', $DeckDir, '--port', "$Port")
if ($NoOpen) {
  $cliArgs += '--no-open'
}
& $npxCmd @cliArgs
exit $LASTEXITCODE
