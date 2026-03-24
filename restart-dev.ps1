param(
  [int[]]$Ports = @(3000, 3001),
  [switch]$NoStart
)

$ErrorActionPreference = "Stop"

Set-Location -Path $PSScriptRoot

function Invoke-Native {
  param(
    [Parameter(Mandatory = $true)][string]$FilePath,
    [Parameter()][string[]]$Args = @()
  )

  & $FilePath @Args
  if ($LASTEXITCODE -ne 0) {
    throw "Comando fallo ($LASTEXITCODE): $FilePath $($Args -join ' ')"
  }
}

Write-Host "==> Cerrando puertos del proyecto: $($Ports -join ', ')"
$killed = @()

foreach ($port in $Ports) {
  $listeners = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
  if (-not $listeners) {
    Write-Host "Puerto ${port}: libre"
    continue
  }

  $pids = $listeners | Select-Object -ExpandProperty OwningProcess -Unique
  foreach ($procId in $pids) {
    try {
      $proc = Get-Process -Id $procId -ErrorAction Stop
      Stop-Process -Id $procId -Force -ErrorAction Stop
      $killed += [PSCustomObject]@{
        Port = $port
        PID = $procId
        Name = $proc.ProcessName
      }
      Write-Host "Puerto ${port}: proceso detenido (PID $procId, $($proc.ProcessName))"
    } catch {
      Write-Warning "Puerto ${port}: no se pudo detener PID $procId - $($_.Exception.Message)"
    }
  }
}

if ($killed.Count -eq 0) {
  Write-Host "No habia procesos escuchando en esos puertos."
}

Write-Host "`n==> Limpiando cache del proyecto"
Invoke-Native -FilePath "pnpm.cmd" -Args @("clean")

$cacheDirs = @(
  ".turbo"
)

foreach ($dir in $cacheDirs) {
  if (Test-Path $dir) {
    Remove-Item -Recurse -Force $dir -ErrorAction SilentlyContinue
    Write-Host "Eliminado: $dir"
  }
}

Get-ChildItem -Recurse -Directory -Filter ".next" -ErrorAction SilentlyContinue |
  Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
Write-Host "Eliminadas carpetas .next"

Get-ChildItem -Recurse -Directory -Filter "dist" -ErrorAction SilentlyContinue |
  Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
Write-Host "Eliminadas carpetas dist"

Get-ChildItem -Recurse -Directory -Filter ".cache" -ErrorAction SilentlyContinue |
  Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
Write-Host "Eliminadas carpetas .cache"

$nextPkg = Join-Path $PSScriptRoot "apps/web/node_modules/next/package.json"
$nextBin = Join-Path $PSScriptRoot "apps/web/node_modules/next/dist/bin/next"
if (-not (Test-Path $nextPkg) -or -not (Test-Path $nextBin)) {
  Write-Host "`n==> Dependencias incompletas detectadas en web; ejecutando pnpm install"
  Invoke-Native -FilePath "pnpm.cmd" -Args @("install", "--force")
}

if (-not (Test-Path $nextPkg) -or -not (Test-Path $nextBin)) {
  throw "No se encontro una instalacion valida de Next.js despues de instalar dependencias."
}

if ($NoStart) {
  Write-Host "`nProceso completado (sin levantar dev por opcion -NoStart)."
  exit 0
}

Write-Host "`n==> Levantando proyecto en modo dev"
try {
  Invoke-Native -FilePath "pnpm.cmd" -Args @("dev")
} catch {
  Write-Warning "pnpm dev fallo. Intentando levantar solo web en puerto 3000..."
  Invoke-Native -FilePath "pnpm.cmd" -Args @("--filter", "@fbc/web", "dev")
}
