# AgriTrack Demo Data Seeder
# Creates one user per role with known credentials, then populates each role's data
# so every dashboard has something to display.
#
# After running, log in to http://localhost:4200 with any of these:
#   admin@demo.com       / Demo1234  -> /admin       (sees ALL data — users, warehouses, vehicles, KPIs)
#   farmer@demo.com      / Demo1234  -> /farmer      (sees own farmer profile, consignments, payments)
#   warehouse@demo.com   / Demo1234  -> /warehouse   (sees slots, conditions, movements)
#   dispatcher@demo.com  / Demo1234  -> /dispatcher  (sees routes, assignments, manifests)
#   driver@demo.com      / Demo1234  -> /driver      (sees assigned manifests, trips)
#   inspector@demo.com   / Demo1234  -> /inspector   (sees inspections, spoilage, certs)
#   buyer@demo.com       / Demo1234  -> /buyer       (sees their manifests)
#   auditor@demo.com     / Demo1234  -> /auditor     (sees audit logs, packages, certs, reports)

$ErrorActionPreference = "Continue"
$BASE = "http://localhost:9191"   # Direct gateway — bypass proxy for seeding
$PWD = "Demo1234"

function Call {
    param([string]$Method, [string]$Path, $Body = $null, $Token = $null, [int[]]$Ok = @(200,201))
    $headers = @{}
    if ($Token) { $headers["Authorization"] = "Bearer $Token" }
    $params = @{ Uri = "$BASE$Path"; Method = $Method; Headers = $headers; UseBasicParsing = $true; TimeoutSec = 15; ErrorAction = "Stop" }
    if ($Body) { $params["Body"] = ($Body | ConvertTo-Json -Depth 10); $params["ContentType"] = "application/json" }
    try {
        $r = Invoke-WebRequest @params;
        $ok = ($Ok -contains $r.StatusCode)
        Write-Host ("  [{0}] {1,-4} {2,-50} -> {3}" -f $(if ($ok) {"OK"} else {"!!"}), $Method, $Path, $r.StatusCode) -ForegroundColor $(if ($ok) {"Green"} else {"Yellow"})
        return ($r.Content | ConvertFrom-Json)
    } catch {
        $code = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { 0 }
        $ok = ($Ok -contains $code)
        Write-Host ("  [{0}] {1,-4} {2,-50} -> {3}" -f $(if ($ok) {"OK"} else {"!!"}), $Method, $Path, $code) -ForegroundColor $(if ($ok) {"Green"} else {"Red"})
        return $null
    }
}

function Register-OrLogin {
    param([string]$Name, [string]$Email, [string]$Role)
    Write-Host "Provisioning $Role -> $Email" -ForegroundColor Cyan
    Call POST "/auth/register" @{ name=$Name; email=$Email; phone="9000000000"; password=$PWD; role=$Role } -Ok @(201,409) | Out-Null
    $r = Call POST "/auth/login" @{ email=$Email; password=$PWD } -Ok @(200)
    if ($r -and $r.data -and $r.data.token) { return @{ token = $r.data.token; userId = $r.data.userId; email = $Email; role = $Role } }
    return $null
}

# --- Locate the MySQL client (PATH first, then common install locations) ---
function Get-MySqlPath {
    $m = (Get-Command mysql -ErrorAction SilentlyContinue).Source
    if ($m) { return $m }
    foreach ($root in @('C:\Program Files\MySQL', 'C:\Program Files\MariaDB', 'C:\xampp\mysql\bin', 'C:\ProgramData\MySQL')) {
        if (Test-Path $root) {
            $c = Get-ChildItem $root -Recurse -Filter mysql.exe -ErrorAction SilentlyContinue | Select-Object -First 1
            if ($c) { return $c.FullName }
        }
    }
    return $null
}

# --- Wipe every table in all agritrack* schemas so seeding starts clean ---
# Uses TRUNCATE (with FK checks disabled) so auto-increment ids reset to 1,
# matching the `else { 1 }` id fallbacks used throughout this script.
function Clear-AllTables {
    param(
        [string]$DbUser = 'root', [string]$DbPass = 'root',
        [string]$DbHost = 'localhost', [int]$DbPort = 3306,
        [string]$SchemaLike = 'agritrack%'
    )
    Write-Host ""
    Write-Host "Clearing existing data (all tables in $SchemaLike schemas)..." -ForegroundColor Cyan
    $mysql = Get-MySqlPath
    if (-not $mysql) {
        Write-Host "  WARNING: mysql client not found - skipping clear. Data will be added on top of existing rows." -ForegroundColor Yellow
        return
    }
    $listQuery = "SELECT CONCAT('``', TABLE_SCHEMA, '``.``', TABLE_NAME, '``') FROM information_schema.TABLES WHERE TABLE_SCHEMA LIKE '$SchemaLike' AND TABLE_TYPE = 'BASE TABLE';"
    $tables = & $mysql -h $DbHost -P $DbPort -u $DbUser "-p$DbPass" -N -B -e $listQuery 2>$null | Where-Object { $_ }
    if (-not $tables) {
        Write-Host "  No tables found (databases may not be created yet) - nothing to clear." -ForegroundColor DarkGray
        return
    }
    $truncates = ($tables | ForEach-Object { "TRUNCATE TABLE $_;" }) -join "`n"
    $sql = "SET FOREIGN_KEY_CHECKS = 0;`n$truncates`nSET FOREIGN_KEY_CHECKS = 1;"
    $sql | & $mysql -h $DbHost -P $DbPort -u $DbUser "-p$DbPass" 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host ("  Cleared {0} table(s)." -f $tables.Count) -ForegroundColor Green
    } else {
        Write-Host "  WARNING: clear command reported errors - check MySQL is running and credentials are correct." -ForegroundColor Yellow
    }
}

Write-Host "=== AGRITRACK DEMO SEEDING ===" -ForegroundColor Cyan

# 0. Clear all existing data before seeding
Clear-AllTables

# 1. Provision one user per role
$admin      = Register-OrLogin "Demo Admin"      "admin@demo.com"      "ADMIN"
$farmer     = Register-OrLogin "Demo Farmer"     "farmer@demo.com"     "FARMER"
$warehouse  = Register-OrLogin "Demo Warehouse"  "warehouse@demo.com"  "WAREHOUSE"
$dispatcher = Register-OrLogin "Demo Dispatcher" "dispatcher@demo.com" "DISPATCHER"
$driver     = Register-OrLogin "Demo Driver"     "driver@demo.com"     "DRIVER"
$inspector  = Register-OrLogin "Demo Inspector"  "inspector@demo.com"  "INSPECTOR"
$buyer      = Register-OrLogin "Demo Buyer"      "buyer@demo.com"      "BUYER"
$auditor    = Register-OrLogin "Demo Auditor"    "auditor@demo.com"    "AUDITOR"

if (-not $admin) { Write-Host "ABORT: admin login failed" -ForegroundColor Red; exit 1 }
$at = $admin.token

# 2. FARMER dashboard data: farmer profile + 3 consignments linked to farmer@demo.com
Write-Host ""
Write-Host "Seeding FARMER data..." -ForegroundColor Cyan
$farmerProfile = Call POST "/farmers/register" @{ name="Demo Farmer"; contactInfo="farmer@demo.com"; farmLocation="Karnataka - Field A" } -Token $at -Ok @(201,409)
$farmerId = if ($farmerProfile -and $farmerProfile.data) { $farmerProfile.data.farmerId } else { 1 }
# If register conflicted, find existing by listing farmer payments through /farmers/me as the farmer user
if ($farmer) {
    $me = Call GET "/farmers/me" -Token $farmer.token -Ok @(200,404)
    if ($me -and $me.data) { $farmerId = $me.data.farmerId }
}
Write-Host "  farmerId = $farmerId" -ForegroundColor DarkGray

# 3 consignments — /consignments/create requires the FARMER role (not ADMIN), so use the farmer token
$ct = if ($farmer) { $farmer.token } else { $at }
$c1 = Call POST "/consignments/create" @{ farmerId=$farmerId; produceType="Tomato"; quantityKg=500.0; pricePerKg=25.0; harvestDate="2026-05-15" } -Token $ct -Ok @(201)
$c2 = Call POST "/consignments/create" @{ farmerId=$farmerId; produceType="Onion";  quantityKg=300.0; pricePerKg=18.0; harvestDate="2026-05-18" } -Token $ct -Ok @(201)
$c3 = Call POST "/consignments/create" @{ farmerId=$farmerId; produceType="Mango";  quantityKg=200.0; pricePerKg=60.0; harvestDate="2026-05-20" } -Token $ct -Ok @(201)
$c1id = if ($c1) { $c1.data.consignmentId } else { 1 }
$c2id = if ($c2) { $c2.data.consignmentId } else { 2 }
$c3id = if ($c3) { $c3.data.consignmentId } else { 3 }

# 3. WAREHOUSE: a fresh warehouse + slots
Write-Host ""
Write-Host "Seeding WAREHOUSE data..." -ForegroundColor Cyan
$wh = Call POST "/warehouses/create" @{ name="Demo Cold Storage"; location="Bangalore"; capacityTon=150.0 } -Token $at -Ok @(201)
$whId = if ($wh) { $wh.data.warehouseId } else { 1 }
$slotA = Call POST "/warehouses/$whId/slots/create" @{ slotCode="DEMO-A-$((Get-Random -Maximum 9999))"; capacityKg=5000.0; temperatureZone="COLD" } -Token $at -Ok @(201)
$slotB = Call POST "/warehouses/$whId/slots/create" @{ slotCode="DEMO-B-$((Get-Random -Maximum 9999))"; capacityKg=5000.0; temperatureZone="DRY"  } -Token $at -Ok @(201)
$slotAid = if ($slotA) { $slotA.data.slotId } else { 1 }
$slotBid = if ($slotB) { $slotB.data.slotId } else { 2 }
# Assign one to consignment 2
Call PUT "/warehouses/slots/$slotAid/assign" @{ consignmentId=$c2id } -Token $at -Ok @(200,409) | Out-Null
# Condition logs
Call POST "/warehouses/slots/$slotAid/conditions/log" @{ temperatureC=4.0; humidityPct=68.0; recordedBy="sensor-1"; status="NORMAL"  } -Token $at -Ok @(201) | Out-Null
Call POST "/warehouses/slots/$slotAid/conditions/log" @{ temperatureC=7.5; humidityPct=82.0; recordedBy="sensor-1"; status="WARNING" } -Token $at -Ok @(201) | Out-Null
Call POST "/warehouses/slots/$slotBid/conditions/log" @{ temperatureC=22.0; humidityPct=45.0; recordedBy="sensor-2"; status="NORMAL" } -Token $at -Ok @(201) | Out-Null
# Stock movement
Call POST "/warehouses/$whId/stock-movements/create" @{ consignmentId=$c2id; fromSlotId=$slotAid; toSlotId=$slotBid; quantityKg=300.0; reason="Reorganization"; movedBy="ops-team" } -Token $at -Ok @(201) | Out-Null

# 4. TRANSPORT: vehicles + route + load assignment
Write-Host ""
Write-Host "Seeding TRANSPORT data..." -ForegroundColor Cyan
$veh1 = Call POST "/vehicles/create" @{ regNumber="KA01DEMO$((Get-Random -Maximum 999))"; type="TRUCK"; capacityKg=5000.0 } -Token $at -Ok @(201)
$veh2 = Call POST "/vehicles/create" @{ regNumber="KA02DEMO$((Get-Random -Maximum 999))"; type="VAN";   capacityKg=2000.0 } -Token $at -Ok @(201)
$veh1id = if ($veh1) { $veh1.data.vehicleId } else { 1 }
$route = Call POST "/routes/create" @{ vehicleId=$veh1id; dispatcherId=$dispatcher.userId; startAt="2026-06-01T08:00:00"; endAt="2026-06-01T18:00:00"; stopsJson='[{"name":"Bangalore"},{"name":"Mysore"},{"name":"Mangalore"}]' } -Token $at -Ok @(201)
$routeId = if ($route) { $route.data.routeId } else { 1 }
Call POST "/routes/$routeId/load-assignments/create" @{ consignmentIds=@($c1id, $c3id); totalWeightKg=700.0 } -Token $at -Ok @(201) | Out-Null

# 5. DELIVERY: manifest + POR + trip
Write-Host ""
Write-Host "Seeding DELIVERY data..." -ForegroundColor Cyan
$man = Call POST "/delivery/manifests/create" @{ routeId=$routeId; buyerId=$buyer.userId; consignmentId=$c1id; quantityKg=500.0 } -Token $at -Ok @(201)
$manId = if ($man) { $man.data.manifestId } else { 1 }
Call PUT "/delivery/manifests/$manId/status" @{ status="IN_TRANSIT" } -Token $at -Ok @(200) | Out-Null
Call POST "/delivery/manifests/$manId/proof-of-receipt" @{ buyerId=$buyer.userId; receivedBy="Demo Buyer"; podType="SIGNATURE"; podUri="/files/demo-pod.png" } -Token $at -Ok @(201) | Out-Null
Call POST "/delivery/trips/log" @{ routeId=$routeId; driverId=$driver.userId; departedAt="2026-06-01T08:30:00"; arrivedAt="2026-06-01T13:00:00"; distanceKm=140.0; notes="Demo trip - uneventful" } -Token $at -Ok @(201) | Out-Null

# 6. INSPECTION: inspection + spoilage + certificate
Write-Host ""
Write-Host "Seeding INSPECTION data..." -ForegroundColor Cyan
Call POST "/inspections/create" @{ consignmentId=$c1id; inspectorId=$inspector.userId; conditionRating="GOOD";    findings="Visual check OK"        } -Token $at -Ok @(201) | Out-Null
Call POST "/inspections/create" @{ consignmentId=$c3id; inspectorId=$inspector.userId; conditionRating="AVERAGE"; findings="Minor bruising detected" } -Token $at -Ok @(201) | Out-Null
Call POST "/spoilage/create"     @{ consignmentId=$c3id; quantityKg=15.0; reason="Bruised fruit"; inspectorId=$inspector.userId } -Token $at -Ok @(201) | Out-Null
Call POST "/compliance/certificates/create" @{ consignmentId=$c1id; issuedBy="FSSAI"; fileUri="/files/cert-c1.pdf" } -Token $at -Ok @(201) | Out-Null
Call POST "/compliance/certificates/create" @{ consignmentId=$c2id; issuedBy="APEDA"; fileUri="/files/cert-c2.pdf" } -Token $at -Ok @(201) | Out-Null

# 7. NOTIFICATIONS / TASKS / KPIs / REPORTS / AUDIT-PACKAGES
Write-Host ""
Write-Host "Seeding NOTIFICATIONS / TASKS / KPIs / REPORTS..." -ForegroundColor Cyan
foreach ($u in @($farmer, $warehouse, $dispatcher, $driver, $inspector, $buyer, $auditor)) {
    Call POST "/notifications/create" @{ userId=$u.userId; entityId=$c1id; message="Welcome to AgriTrack, $($u.role.ToLower())"; category="CONSIGNMENT" } -Token $at -Ok @(201) | Out-Null
}
Call POST "/tasks/create" @{ assignedTo=$inspector.userId;  relatedEntityId=$c1id; description="Inspect Tomato consignment"; dueDate="2026-06-05T17:00:00" } -Token $at -Ok @(201) | Out-Null
Call POST "/tasks/create" @{ assignedTo=$dispatcher.userId; relatedEntityId=$routeId; description="Confirm route departure"; dueDate="2026-06-01T07:30:00" } -Token $at -Ok @(201) | Out-Null
Call POST "/tasks/create" @{ assignedTo=$warehouse.userId;  relatedEntityId=$c2id; description="Move Onion to dry storage"; dueDate="2026-06-02T12:00:00" } -Token $at -Ok @(201) | Out-Null
Call POST "/kpis/create" @{ name="Monthly Spoilage Rate";   definition="Spoiled kg / Total kg"; target=5.0;  currentValue=3.2; reportingPeriod="MONTHLY"   } -Token $at -Ok @(201) | Out-Null
Call POST "/kpis/create" @{ name="On-Time Delivery";        definition="Delivered on time / Total";       target=95.0; currentValue=92.1; reportingPeriod="MONTHLY" } -Token $at -Ok @(201) | Out-Null
Call POST "/kpis/create" @{ name="Warehouse Utilization";   definition="Occupied / Total slots";         target=80.0; currentValue=64.5; reportingPeriod="WEEKLY"  } -Token $at -Ok @(201) | Out-Null
Call POST "/reports/generate"        @{ scope="SPOILAGE";   parametersJson='{"period":"2026-Q2"}' } -Token $at -Ok @(201) | Out-Null
Call POST "/reports/generate"        @{ scope="DELIVERY";   parametersJson='{"period":"2026-Q2"}' } -Token $at -Ok @(201) | Out-Null
Call POST "/audit-packages/generate" @{ periodStart="2026-04-01"; periodEnd="2026-06-30" } -Token $at -Ok @(201) | Out-Null

Write-Host ""
Write-Host "=== DEMO DATA READY ===" -ForegroundColor Green
Write-Host ""
Write-Host "Login at http://localhost:4200/login with any of these:" -ForegroundColor Yellow
Write-Host ""
Write-Host "  admin@demo.com       / Demo1234"
Write-Host "  farmer@demo.com      / Demo1234"
Write-Host "  warehouse@demo.com   / Demo1234"
Write-Host "  dispatcher@demo.com  / Demo1234"
Write-Host "  driver@demo.com      / Demo1234"
Write-Host "  inspector@demo.com   / Demo1234"
Write-Host "  buyer@demo.com       / Demo1234"
Write-Host "  auditor@demo.com     / Demo1234"
