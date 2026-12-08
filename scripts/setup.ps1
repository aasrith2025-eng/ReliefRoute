$ErrorActionPreference = "Stop"
Set-Location (Split-Path $PSScriptRoot -Parent)
function Run($Exe, $Params) {
  & $Exe @Params
  if ($LASTEXITCODE -ne 0) { throw "$Exe failed with exit code $LASTEXITCODE" }
}
Run npm.cmd @("--version")
Run python @("--version")
Push-Location frontend
try { Run npm.cmd @("install") } finally { Pop-Location }
Run python @("-m","venv","backend/.venv")
Run "backend/.venv/Scripts/python.exe" @("-m","pip","install","-r","backend/requirements.txt")
if (!(Test-Path backend/.env)) { Copy-Item backend/.env.example backend/.env }
Write-Host "Setup complete. Open the project in VS Code and use Terminal > Run Task."
