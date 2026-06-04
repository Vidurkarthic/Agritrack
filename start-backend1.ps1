# # start-backend.ps1
# # One-click launcher for the AgriTrack microservices backend.
# #
# # How to run:
# #   - Right-click this file -> "Run with PowerShell"   (recommended one-click)
# #   - Or from any terminal:  powershell -ExecutionPolicy Bypass -File .\start-backend.ps1
# #
# # What it does (in order):
# #   Stage 1: config-server (8888) + service-registry / Eureka (8761)
# #   Stage 2: api-gateway (9191) + auth/farmer/warehouse/transport/delivery/inspection/notification (8081..8087)
# #
# # Each service runs hidden in the background. Per-service logs go to:
# #   <project-root>\logs\<service>.log     (stdout)
# #   <project-root>\logs\<service>-err.log (stderr)
# #
# # To STOP everything, run the one-liner printed at the end of this script.

# $ErrorActionPreference = 'Stop'

# # --- Paths ---
# $projectRoot   = Split-Path -Parent $MyInvocation.MyCommand.Path
# $microservices = Join-Path $projectRoot 'Agritrack_Microservices-main'
# $logsDir       = Join-Path $projectRoot 'logs'
# if (-not (Test-Path $logsDir)) { New-Item -ItemType Directory -Path $logsDir -Force | Out-Null }

# Write-Host ""
# Write-Host "==================================================" -ForegroundColor Cyan
# Write-Host "  AgriTrack backend launcher" -ForegroundColor Cyan
# Write-Host "==================================================" -ForegroundColor Cyan
# Write-Host "Project root: $projectRoot"
# Write-Host "Logs:         $logsDir"
# Write-Host ""

# # --- Locate Maven: PATH first, then known install location ---
# $mvn = (Get-Command mvn -ErrorAction SilentlyContinue).Source
# if (-not $mvn) {
#     $candidates = @(
#         'C:\Users\2484956\Downloads\Open Source_Apache Software Foundation_Apache Maven_Windows_4.0.0_apache-maven-4.0.0-rc-4-bin\apache-maven-4.0.0-rc-4\bin\mvn.cmd',
#         'C:\Program Files\Apache\maven\bin\mvn.cmd',
#         'C:\apache-maven\bin\mvn.cmd'
#     )
#     foreach ($c in $candidates) { if (Test-Path $c) { $mvn = $c; break } }
# }
# if (-not $mvn) {
#     Write-Host "ERROR: Could not find Maven (mvn). Install Maven or add it to PATH, then re-run." -ForegroundColor Red
#     Read-Host "Press Enter to exit"
#     exit 1
# }
# Write-Host ("Maven: " + $mvn) -ForegroundColor DarkGray

# # --- Soft check: MySQL running? ---
# $mysql = Get-Service -Name 'MySQL*' -ErrorAction SilentlyContinue | Where-Object { $_.Status -eq 'Running' }
# if (-not $mysql) {
#     Write-Host "WARNING: No MySQL service appears to be running. Database-backed services will fail." -ForegroundColor Yellow
# } else {
#     Write-Host ("MySQL: " + ($mysql.Name -join ', ') + " running") -ForegroundColor DarkGray
# }

# # --- Helpers ---
# function Test-PortInUse([int]$Port) {
#     [bool](Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue)
# }

# function Wait-PortReady([int]$Port, [int]$TimeoutSec = 240) {
#     $deadline = (Get-Date).AddSeconds($TimeoutSec)
#     while ((Get-Date) -lt $deadline) {
#         if (Test-PortInUse $Port) { return $true }
#         Start-Sleep -Seconds 2
#     }
#     return $false
# }

# function Start-Backend([string]$Module, [int]$Port) {
#     if (Test-PortInUse $Port) {
#         Write-Host ("  [{0,5}] {1,-21} already running -> skip" -f $Port, $Module) -ForegroundColor Yellow
#         return
#     }
#     $logOut = Join-Path $logsDir ($Module + '.log')
#     $logErr = Join-Path $logsDir ($Module + '-err.log')
#     Write-Host ("  [{0,5}] {1,-21} starting..." -f $Port, $Module)
#     Start-Process -FilePath $mvn `
#                   -ArgumentList @('-pl', $Module, '-DskipTests', 'spring-boot:run') `
#                   -WorkingDirectory $microservices `
#                   -RedirectStandardOutput $logOut `
#                   -RedirectStandardError $logErr `
#                   -WindowStyle Hidden | Out-Null
# }

# # --- Stage 1: config-server + Eureka ---
# Write-Host ""
# Write-Host "Stage 1: config-server + service-registry" -ForegroundColor Cyan
# Start-Backend 'config-server'    8888
# Start-Backend 'service-registry' 8761
# Write-Host "Waiting for stage 1 to listen (up to 4 min)..."
# $stage1Ok = (Wait-PortReady 8888) -and (Wait-PortReady 8761)
# if (-not $stage1Ok) {
#     Write-Host "Stage 1 failed to come up. Check logs in $logsDir" -ForegroundColor Red
#     Read-Host "Press Enter to exit"
#     exit 1
# }
# Write-Host "Stage 1 ready." -ForegroundColor Green

# # --- Stage 2: gateway + 7 microservices ---
# Write-Host ""
# Write-Host "Stage 2: api-gateway + 7 microservices" -ForegroundColor Cyan
# Start-Backend 'api-gateway'          9191
# Start-Backend 'auth-service'         8081
# Start-Backend 'farmer-service'       8082
# Start-Backend 'warehouse-service'    8083
# Start-Backend 'transport-service'    8084
# Start-Backend 'delivery-service'     8085
# Start-Backend 'inspection-service'   8086
# Start-Backend 'notification-service' 8087

# Write-Host "Waiting for stage 2 to listen (up to 4 min per service)..."
# $results = New-Object System.Collections.ArrayList
# $services = @(
#     @{Name='api-gateway';          Port=9191},
#     @{Name='auth-service';         Port=8081},
#     @{Name='farmer-service';       Port=8082},
#     @{Name='warehouse-service';    Port=8083},
#     @{Name='transport-service';    Port=8084},
#     @{Name='delivery-service';     Port=8085},
#     @{Name='inspection-service';   Port=8086},
#     @{Name='notification-service'; Port=8087}
# )
# foreach ($s in $services) {
#     if (Wait-PortReady $s.Port 240) {
#         Write-Host ("  [{0,5}] {1,-21} UP" -f $s.Port, $s.Name) -ForegroundColor Green
#         [void]$results.Add(@{Name=$s.Name; Port=$s.Port; Status='UP'})
#     } else {
#         Write-Host ("  [{0,5}] {1,-21} TIMEOUT (see {2}\{1}.log)" -f $s.Port, $s.Name, $logsDir) -ForegroundColor Red
#         [void]$results.Add(@{Name=$s.Name; Port=$s.Port; Status='TIMEOUT'})
#     }
# }

# # --- Summary ---
# Write-Host ""
# Write-Host "==================================================" -ForegroundColor Cyan
# Write-Host "  Backend status" -ForegroundColor Cyan
# Write-Host "==================================================" -ForegroundColor Cyan
# Write-Host ("  [{0,5}] {1,-21} {2}" -f 8888, 'config-server',    'UP') -ForegroundColor Green
# Write-Host ("  [{0,5}] {1,-21} {2}" -f 8761, 'service-registry', 'UP') -ForegroundColor Green
# foreach ($r in $results) {
#     $color = if ($r.Status -eq 'UP') { 'Green' } else { 'Red' }
#     Write-Host ("  [{0,5}] {1,-21} {2}" -f $r.Port, $r.Name, $r.Status) -ForegroundColor $color
# }
# Write-Host ""
# Write-Host "Eureka dashboard: http://localhost:8761" -ForegroundColor Cyan
# Write-Host "API gateway:      http://localhost:9191" -ForegroundColor Cyan
# Write-Host ""
# Write-Host "To STOP everything, run this in PowerShell:" -ForegroundColor DarkGray
# Write-Host '  8888,8761,9191,8081,8082,8083,8084,8085,8086,8087 | %{ Get-NetTCPConnection -LocalPort $_ -State Listen -ErrorAction SilentlyContinue } | %{ Stop-Process -Id $_.OwningProcess -Force }' -ForegroundColor DarkGray
# Write-Host ""
# Read-Host "Press Enter to close this window (services will keep running)"
# start-backend-stable.ps1
# Stability-focused launcher for AgriTrack microservices.
#
# Improvements over the original start-backend.ps1:
#   1. Builds JARs once, then runs `java -jar` directly (no Maven process per service)
#      -> Cuts memory usage roughly in half and eliminates Maven overhead.
#   2. Sets explicit JVM heap limits (-Xms / -Xmx) so services can't bloat unbounded.
#   3. Enables G1GC with tuned pause targets so GC doesn't freeze your service.
#   4. Adds an OutOfMemoryError dump path so you can see exactly what died.
#   5. Optional auto-restart watcher: re-launches a service if its port goes silent.
#
# Run:
#   powershell -ExecutionPolicy Bypass -File .\start-backend-stable.ps1
#
# To stop everything, use the one-liner printed at the end.

$ErrorActionPreference = 'Stop'

# --- Paths ---
$projectRoot   = Split-Path -Parent $MyInvocation.MyCommand.Path
$microservices = Join-Path $projectRoot 'Agritrack_Microservices-main'
$logsDir       = Join-Path $projectRoot 'logs'
$dumpDir       = Join-Path $projectRoot 'heap-dumps'
if (-not (Test-Path $logsDir)) { New-Item -ItemType Directory -Path $logsDir -Force | Out-Null }
if (-not (Test-Path $dumpDir)) { New-Item -ItemType Directory -Path $dumpDir -Force | Out-Null }

Write-Host ""
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "  AgriTrack STABLE launcher (JAR mode)" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "Project root: $projectRoot"
Write-Host "Logs:         $logsDir"
Write-Host "Heap dumps:   $dumpDir"
Write-Host ""

# --- Locate Maven (only needed for the one-time build) ---
$mvn = (Get-Command mvn -ErrorAction SilentlyContinue).Source
if (-not $mvn) {
    $candidates = @(
        'C:\Users\2484956\Downloads\Open Source_Apache Software Foundation_Apache Maven_Windows_4.0.0_apache-maven-4.0.0-rc-4-bin\apache-maven-4.0.0-rc-4\bin\mvn.cmd',
        'C:\Program Files\Apache\maven\bin\mvn.cmd',
        'C:\apache-maven\bin\mvn.cmd'
    )
    foreach ($c in $candidates) { if (Test-Path $c) { $mvn = $c; break } }
}
if (-not $mvn) {
    Write-Host "ERROR: Could not find Maven. Install Maven or add it to PATH." -ForegroundColor Red
    Read-Host "Press Enter to exit"; exit 1
}

# --- Locate Java ---
$java = (Get-Command java -ErrorAction SilentlyContinue).Source
if (-not $java) {
    Write-Host "ERROR: Could not find java. Install JDK 21 and add it to PATH." -ForegroundColor Red
    Read-Host "Press Enter to exit"; exit 1
}
Write-Host ("Java:  " + $java) -ForegroundColor DarkGray
Write-Host ("Maven: " + $mvn)  -ForegroundColor DarkGray

# --- Stop any services left running from a previous launch ---
# `mvn clean` deletes the target/*.jar files. If a service from an earlier run
# is still alive it holds its jar open, and the clean fails with
# "Failed to delete ...jar". Stopping stale services first makes re-runs safe.
$backendPorts = @(8888, 8761, 9191, 8081, 8082, 8083, 8084, 8085, 8086, 8087)
$stale = $backendPorts |
    ForEach-Object { Get-NetTCPConnection -LocalPort $_ -State Listen -ErrorAction SilentlyContinue } |
    Select-Object -ExpandProperty OwningProcess -Unique
if ($stale) {
    Write-Host ""
    Write-Host ("Stopping {0} service(s) still running from a previous launch..." -f $stale.Count) -ForegroundColor Yellow
    foreach ($procId in $stale) {
        try {
            Stop-Process -Id $procId -Force -ErrorAction Stop
            Write-Host ("  stopped PID {0}" -f $procId) -ForegroundColor DarkGray
        } catch {
            Write-Host ("  could not stop PID {0}: {1}" -f $procId, $_.Exception.Message) -ForegroundColor Red
        }
    }
    # Give the OS a moment to release the jar file handles before clean runs.
    Start-Sleep -Seconds 3
}

# --- One-time build of all modules (skip if you've already built) ---
Write-Host ""
Write-Host "Building all modules (skip tests)... this runs once." -ForegroundColor Cyan
$buildLog = Join-Path $logsDir 'build.log'
& $mvn -f (Join-Path $microservices 'pom.xml') -DskipTests clean package *> $buildLog
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed. See $buildLog" -ForegroundColor Red
    Read-Host "Press Enter to exit"; exit 1
}
Write-Host "Build OK." -ForegroundColor Green

# --- Service definitions ---
# Heap sizes are tuned for a developer laptop. Lightweight infra services
# get less heap; business services get a bit more. Adjust if you have lots of RAM.
$serviceDefs = @(
    @{Name='config-server';        Port=8888; Xms='128m'; Xmx='256m'},
    @{Name='service-registry';     Port=8761; Xms='128m'; Xmx='256m'},
    @{Name='api-gateway';          Port=9191; Xms='192m'; Xmx='384m'},
    @{Name='auth-service';         Port=8081; Xms='192m'; Xmx='384m'},
    @{Name='farmer-service';       Port=8082; Xms='192m'; Xmx='384m'},
    @{Name='warehouse-service';    Port=8083; Xms='192m'; Xmx='384m'},
    @{Name='transport-service';    Port=8084; Xms='192m'; Xmx='384m'},
    @{Name='delivery-service';     Port=8085; Xms='192m'; Xmx='384m'},
    @{Name='inspection-service';   Port=8086; Xms='192m'; Xmx='384m'},
    @{Name='notification-service'; Port=8087; Xms='192m'; Xmx='384m'}
)
# Total max heap with these settings: ~3.5 GB. Add ~200MB per JVM for non-heap.
# Plan for ~5-6 GB total Java footprint. If you have only 8 GB RAM total,
# lower every Xmx by 64-128 MB or run fewer services.

function Test-PortInUse([int]$Port) {
    [bool](Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue)
}

function Wait-PortReady([int]$Port, [int]$TimeoutSec = 240) {
    $deadline = (Get-Date).AddSeconds($TimeoutSec)
    while ((Get-Date) -lt $deadline) {
        if (Test-PortInUse $Port) { return $true }
        Start-Sleep -Seconds 2
    }
    return $false
}

function Find-ServiceJar([string]$Module) {
    $target = Join-Path $microservices "$Module\target"
    if (-not (Test-Path $target)) { return $null }
    # Prefer the executable Spring Boot jar (not the *-plain or *-sources)
    $jar = Get-ChildItem -Path $target -Filter '*.jar' |
           Where-Object { $_.Name -notmatch '(plain|sources|javadoc)' } |
           Select-Object -First 1
    if ($jar) { return $jar.FullName } else { return $null }
}

function Start-StableService([hashtable]$Svc) {
    if (Test-PortInUse $Svc.Port) {
        Write-Host ("  [{0,5}] {1,-21} already running -> skip" -f $Svc.Port, $Svc.Name) -ForegroundColor Yellow
        return
    }
    $jar = Find-ServiceJar $Svc.Name
    if (-not $jar) {
        Write-Host ("  [{0,5}] {1,-21} NO JAR FOUND in target/" -f $Svc.Port, $Svc.Name) -ForegroundColor Red
        return
    }
    $logOut = Join-Path $logsDir ($Svc.Name + '.log')
    $logErr = Join-Path $logsDir ($Svc.Name + '-err.log')

    # JVM args designed for stability on a dev laptop:
    #   -Xms / -Xmx     bound the heap so one service can't eat the machine
    #   G1GC + 200ms    keep GC pauses short so Eureka heartbeats don't miss
    #   ExitOnOOM       kill the JVM cleanly on OOM instead of zombie-ing
    #   HeapDumpOnOOM   write a .hprof you can inspect after a crash
    #   StringDedup     small memory win, free
    $jvmArgs = @(
        "-Xms$($Svc.Xms)",
        "-Xmx$($Svc.Xmx)",
        '-XX:+UseG1GC',
        '-XX:MaxGCPauseMillis=200',
        '-XX:+UseStringDeduplication',
        '-XX:+HeapDumpOnOutOfMemoryError',
        "-XX:HeapDumpPath=`"$dumpDir`"",
        '-XX:+ExitOnOutOfMemoryError',
        '-Djava.net.preferIPv4Stack=true',
        '-jar', "`"$jar`""
    )

    Write-Host ("  [{0,5}] {1,-21} starting (heap {2}/{3})..." -f $Svc.Port, $Svc.Name, $Svc.Xms, $Svc.Xmx)
    Start-Process -FilePath $java `
                  -ArgumentList $jvmArgs `
                  -WorkingDirectory $microservices `
                  -RedirectStandardOutput $logOut `
                  -RedirectStandardError $logErr `
                  -WindowStyle Hidden | Out-Null
}

# --- Stage 1: config-server + Eureka ---
Write-Host ""
Write-Host "Stage 1: config-server + service-registry" -ForegroundColor Cyan
Start-StableService ($serviceDefs | Where-Object { $_.Name -eq 'config-server' })
Start-StableService ($serviceDefs | Where-Object { $_.Name -eq 'service-registry' })
Write-Host "Waiting for stage 1 to listen (up to 4 min)..."
$stage1Ok = (Wait-PortReady 8888) -and (Wait-PortReady 8761)
if (-not $stage1Ok) {
    Write-Host "Stage 1 failed. Check logs in $logsDir" -ForegroundColor Red
    Read-Host "Press Enter to exit"; exit 1
}
Write-Host "Stage 1 ready." -ForegroundColor Green

# --- Stage 2: gateway + 7 business services ---
Write-Host ""
Write-Host "Stage 2: api-gateway + 7 microservices" -ForegroundColor Cyan
$stage2 = $serviceDefs | Where-Object { $_.Name -notin @('config-server','service-registry') }
foreach ($s in $stage2) { Start-StableService $s }

Write-Host "Waiting for stage 2 to listen (up to 4 min per service)..."
$results = New-Object System.Collections.ArrayList
foreach ($s in $stage2) {
    if (Wait-PortReady $s.Port 240) {
        Write-Host ("  [{0,5}] {1,-21} UP" -f $s.Port, $s.Name) -ForegroundColor Green
        [void]$results.Add(@{Name=$s.Name; Port=$s.Port; Status='UP'})
    } else {
        Write-Host ("  [{0,5}] {1,-21} TIMEOUT (see {2}\{1}.log)" -f $s.Port, $s.Name, $logsDir) -ForegroundColor Red
        [void]$results.Add(@{Name=$s.Name; Port=$s.Port; Status='TIMEOUT'})
    }
}

# --- Summary ---
Write-Host ""
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "  Backend status" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ("  [{0,5}] {1,-21} {2}" -f 8888, 'config-server',    'UP') -ForegroundColor Green
Write-Host ("  [{0,5}] {1,-21} {2}" -f 8761, 'service-registry', 'UP') -ForegroundColor Green
foreach ($r in $results) {
    $color = if ($r.Status -eq 'UP') { 'Green' } else { 'Red' }
    Write-Host ("  [{0,5}] {1,-21} {2}" -f $r.Port, $r.Name, $r.Status) -ForegroundColor $color
}
Write-Host ""
Write-Host "Eureka dashboard: http://localhost:8761" -ForegroundColor Cyan
Write-Host "API gateway:      http://localhost:9191" -ForegroundColor Cyan
Write-Host ""

# --- Optional: auto-restart watcher (asks before enabling) ---
Write-Host "Optional: enable auto-restart watcher?" -ForegroundColor Cyan
Write-Host "  It checks every 60s whether each service's port is still listening."
Write-Host "  If a port goes silent, it relaunches that service automatically."
$choice = Read-Host "Enable watcher? (y/N)"
if ($choice -match '^(y|Y)') {
    Write-Host ""
    Write-Host "Watcher running. Close this window to stop watching" -ForegroundColor Yellow
    Write-Host "(services keep running; only the watcher stops)." -ForegroundColor Yellow
    Write-Host ""
    while ($true) {
        Start-Sleep -Seconds 60
        foreach ($s in $serviceDefs) {
            if (-not (Test-PortInUse $s.Port)) {
                $ts = Get-Date -Format 'HH:mm:ss'
                Write-Host ("[{0}] {1,-21} on port {2} is DOWN -> relaunching" -f $ts, $s.Name, $s.Port) -ForegroundColor Yellow
                Start-StableService $s
            }
        }
    }
} else {
    Write-Host ""
    Write-Host "To STOP everything, run this in PowerShell:" -ForegroundColor DarkGray
    Write-Host '  8888,8761,9191,8081,8082,8083,8084,8085,8086,8087 | %{ Get-NetTCPConnection -LocalPort $_ -State Listen -ErrorAction SilentlyContinue } | %{ Stop-Process -Id $_.OwningProcess -Force }' -ForegroundColor DarkGray
    Read-Host "Press Enter to close this window (services will keep running)"
}