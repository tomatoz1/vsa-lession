param([switch]$Stop)
$ErrorActionPreference = 'Stop'
$labUrl = 'http://localhost:4173'
$serverPath = Join-Path $PSScriptRoot 'server.mjs'

function Test-LabReady {
    try {
        $health = Invoke-RestMethod 'http://127.0.0.1:4173/health' -TimeoutSec 1 -UseBasicParsing
        return $health.app -eq 'vsa-training-lab'
    } catch { return $false }
}

try {
    if ($Stop) {
        $listener = Get-NetTCPConnection -LocalPort 4173 -State Listen -ErrorAction SilentlyContinue
        if ($listener) {
            $serverProcess = Get-CimInstance Win32_Process -Filter "ProcessId = $($listener.OwningProcess)"
            if ($serverProcess.Name -ne 'node.exe' -or $serverProcess.CommandLine -notmatch [regex]::Escape($serverPath)) {
                throw 'พอร์ต 4173 ถูกใช้งานโดยโปรแกรมอื่น จึงไม่ได้ปิดโปรแกรมนั้น'
            }
            Stop-Process -Id $listener.OwningProcess -ErrorAction Stop
        }
        exit 0
    }

    if (!(Test-LabReady)) {
        $nodeCommand = Get-Command node.exe -ErrorAction SilentlyContinue
        $nodePath = if ($nodeCommand) { $nodeCommand.Source } else { Join-Path $env:ProgramFiles 'nodejs\node.exe' }
        if (!(Test-Path -LiteralPath $nodePath)) { throw 'ไม่พบ Node.js กรุณาติดตั้ง Node.js 22 ขึ้นไป แล้วเปิดโปรแกรมอีกครั้ง' }
        $nodeVersion = [version]((& $nodePath --version).TrimStart('v'))
        if ($nodeVersion.Major -lt 22) { throw 'โปรแกรมต้องใช้ Node.js 22 ขึ้นไป กรุณาอัปเดต Node.js ก่อน' }
        $serverProcess = Start-Process -FilePath $nodePath -ArgumentList ('"' + $serverPath + '"') -WorkingDirectory $PSScriptRoot -WindowStyle Hidden -PassThru
        $ready = $false
        for ($attempt = 0; $attempt -lt 40; $attempt++) {
            if (Test-LabReady) { $ready = $true; break }
            $serverProcess.Refresh()
            if ($serverProcess.HasExited) { throw 'เปิดเซิร์ฟเวอร์ไม่ได้ พอร์ต 4173 อาจถูกใช้โดยโปรแกรมอื่น' }
            Start-Sleep -Milliseconds 150
        }
        if (!$ready) { throw 'โปรแกรมเริ่มทำงานไม่ทันเวลา ลองเปิดใหม่อีกครั้ง' }
    }

    $edgePaths = @(
        (Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'),
        (Join-Path $env:ProgramFiles 'Microsoft\Edge\Application\msedge.exe'),
        (Join-Path $env:LOCALAPPDATA 'Microsoft\Edge\Application\msedge.exe')
    )
    $edgePath = $edgePaths | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
    if ($edgePath) { Start-Process -FilePath $edgePath -ArgumentList ('--app=' + $labUrl) -WindowStyle Normal }
    else { Start-Process $labUrl -WindowStyle Normal }
} catch {
    [Console]::Error.WriteLine($_.Exception.Message)
    $shellPopup = New-Object -ComObject WScript.Shell
    $null = $shellPopup.Popup($_.Exception.Message, 10, 'VSA Training Lab', 16)
    exit 1
}


