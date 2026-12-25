$ErrorActionPreference = 'Stop'
$projectDir = $PSScriptRoot
$address = 'http://127.0.0.1:4173/jianghu.html'
$available = $false
try { $response = Invoke-WebRequest -Uri $address -UseBasicParsing -TimeoutSec 2; $available = $response.StatusCode -eq 200 } catch {}
if (-not $available) {
    $nodePath = (Get-Command node -ErrorAction Stop).Source
    Start-Process -FilePath $nodePath -ArgumentList 'work/server.cjs' -WorkingDirectory $projectDir -WindowStyle Hidden -RedirectStandardOutput (Join-Path $projectDir 'work/chapter-server.log') -RedirectStandardError (Join-Path $projectDir 'work/chapter-server-error.log')
    for ($attempt = 0; $attempt -lt 20; $attempt++) {
        Start-Sleep -Milliseconds 250
        try { $response = Invoke-WebRequest -Uri $address -UseBasicParsing -TimeoutSec 2; if ($response.StatusCode -eq 200) { $available = $true; break } } catch {}
    }
}
if (-not $available) { throw '试玩服务未能启动，请查看 work/chapter-server-error.log。' }
Start-Process $address
