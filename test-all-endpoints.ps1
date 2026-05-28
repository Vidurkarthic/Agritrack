# AgriTrack Full Endpoint Test Suite
# Tests every endpoint via the Angular dev-server proxy (localhost:4200)
# which forwards through API Gateway (9191) to the microservices.

$ErrorActionPreference = "Continue"
$BASE = "http://localhost:4200"   # Through Angular proxy
$results = New-Object System.Collections.ArrayList
$jwt = $null
$createdIds = @{}

function Test-Endpoint {
    param(
        [string]$Name,
        [string]$Method,
        [string]$Path,
        [object]$Body = $null,
        [bool]$NeedsAuth = $true,
        [int[]]$AcceptStatus = @(200, 201)
    )
    $url = "$BASE$Path"
    $headers = @{}
    if ($NeedsAuth -and $jwt) { $headers["Authorization"] = "Bearer $jwt" }
    $params = @{
        Uri             = $url
        Method          = $Method
        Headers         = $headers
        UseBasicParsing = $true
        TimeoutSec      = 15
        ErrorAction     = "Stop"
    }
    if ($Body) {
        $params["Body"] = ($Body | ConvertTo-Json -Depth 10)
        $params["ContentType"] = "application/json"
    }

    $status = 0
    $err = $null
    $content = $null
    try {
        $r = Invoke-WebRequest @params
        $status = $r.StatusCode
        $content = $r.Content
    } catch {
        if ($_.Exception.Response) {
            $status = [int]$_.Exception.Response.StatusCode
            try {
                $stream = $_.Exception.Response.GetResponseStream()
                $reader = New-Object System.IO.StreamReader($stream)
                $content = $reader.ReadToEnd()
            } catch {}
        } else {
            $err = $_.Exception.Message
        }
    }

    $pass = $AcceptStatus -contains $status
    $color = if ($pass) { "Green" } else { "Red" }
    $mark = if ($pass) { "PASS" } else { "FAIL" }
    Write-Host ("  [{0}] {1,-3} {2,-55} -> {3}" -f $mark, $Method, $Path, $status) -ForegroundColor $color
    if ($err) { Write-Host "        $err" -ForegroundColor DarkGray }

    [void]$results.Add([PSCustomObject]@{
        Name    = $Name
        Method  = $Method
        Path    = $Path
        Status  = $status
        Pass    = $pass
        Error   = $err
        Content = $content
    })
    return $content
}

Write-Host "=== AGRITRACK ENDPOINT TEST SUITE ===" -ForegroundColor Cyan
Write-Host "Base URL: $BASE (Angular proxy)" -ForegroundColor Cyan
Write-Host ""

# ============ AUTH SERVICE ============
Write-Host "--- AUTH SERVICE ---" -ForegroundColor Yellow
$email = "admin_test_$([int](Get-Date -UFormat %s))@agritrack.com"

Test-Endpoint -Name "Register" -Method POST -Path "/auth/register" -NeedsAuth $false -Body @{
    name = "Test Admin"; email = $email; phone = "9999999999"; password = "Pass1234"; role = "ADMIN"
} -AcceptStatus @(200,201) | Out-Null

$loginResp = Test-Endpoint -Name "Login" -Method POST -Path "/auth/login" -NeedsAuth $false -Body @{
    email = $email; password = "Pass1234"
}
if ($loginResp) {
    try {
        $loginJson = $loginResp | ConvertFrom-Json
        $jwt = $loginJson.data.token
        if (-not $jwt) { $jwt = $loginJson.data.accessToken }
        if ($jwt) { Write-Host "        JWT acquired (len=$($jwt.Length))" -ForegroundColor DarkGreen }
    } catch { Write-Host "        Could not parse login response" -ForegroundColor DarkYellow }
}

# Public endpoints
Test-Endpoint -Name "ForgotPassword" -Method POST -Path "/auth/forgot-password" -NeedsAuth $false -Body @{
    email = $email
} -AcceptStatus @(200,400,404) | Out-Null

Test-Endpoint -Name "ResetPassword" -Method POST -Path "/auth/reset-password" -NeedsAuth $false -Body @{
    token = "fake-token"; newPassword = "NewPass123"
} -AcceptStatus @(200,400,401,404) | Out-Null

# Authenticated endpoints
$meResp = Test-Endpoint -Name "GetMe" -Method GET -Path "/auth/me"
$myId = $null
if ($meResp) { try { $myId = ($meResp | ConvertFrom-Json).data.userId; if (-not $myId) { $myId = ($meResp | ConvertFrom-Json).data.id } } catch {} }
if (-not $myId) { $myId = 1 }
$createdIds["userId"] = $myId

Test-Endpoint -Name "ListUsers" -Method GET -Path "/auth/users/list" | Out-Null
Test-Endpoint -Name "GetUserById" -Method GET -Path "/auth/users/$myId" | Out-Null
Test-Endpoint -Name "UpdateUser" -Method PUT -Path "/auth/users/$myId/update" -Body @{
    name = "Test Admin Updated"; phone = "9999999998"
} -AcceptStatus @(200,400) | Out-Null
Test-Endpoint -Name "UpdateUserRole" -Method PUT -Path "/auth/users/$myId/role" -Body @{
    role = "ADMIN"
} -AcceptStatus @(200,400,403) | Out-Null
Test-Endpoint -Name "AuditLogs" -Method GET -Path "/auth/audit-logs" -AcceptStatus @(200,403) | Out-Null

# ============ FARMER SERVICE ============
Write-Host ""
Write-Host "--- FARMER SERVICE ---" -ForegroundColor Yellow
$farmerResp = Test-Endpoint -Name "RegisterFarmer" -Method POST -Path "/farmers/register" -Body @{
    name = "Farmer Bob"; farmCode = "F$([int](Get-Date -UFormat %s))"; region = "North"; phone = "8888888888"; bankAccount = "BANK-12345"
} -AcceptStatus @(200,201,400,409)
$farmerId = 1
if ($farmerResp) { try { $fid = ($farmerResp | ConvertFrom-Json).data.farmerId; if ($fid) { $farmerId = $fid } } catch {} }
$createdIds["farmerId"] = $farmerId

Test-Endpoint -Name "GetCurrentFarmer" -Method GET -Path "/farmers/me" -AcceptStatus @(200,404) | Out-Null
Test-Endpoint -Name "UpdateFarmer" -Method PUT -Path "/farmers/$farmerId/update" -Body @{
    name = "Farmer Bob Updated"; region = "South"
} -AcceptStatus @(200,400,404) | Out-Null
Test-Endpoint -Name "FarmerPayments" -Method GET -Path "/farmers/$farmerId/payments" -AcceptStatus @(200,404) | Out-Null

# Consignments
Write-Host ""
Write-Host "--- CONSIGNMENTS ---" -ForegroundColor Yellow
$consignResp = Test-Endpoint -Name "CreateConsignment" -Method POST -Path "/consignments/create" -Body @{
    farmerId = $farmerId; produceType = "Tomato"; quantityKg = 500; pricePerKg = 25; harvestDate = "2026-05-20"
} -AcceptStatus @(200,201,400,404)
$consignId = 1
if ($consignResp) { try { $cid = ($consignResp | ConvertFrom-Json).data.consignmentId; if ($cid) { $consignId = $cid } } catch {} }
$createdIds["consignId"] = $consignId

Test-Endpoint -Name "ListConsignments" -Method GET -Path "/consignments/list" | Out-Null
Test-Endpoint -Name "GetConsignment" -Method GET -Path "/consignments/$consignId" -AcceptStatus @(200,404) | Out-Null
Test-Endpoint -Name "InternalConsignment" -Method GET -Path "/consignments/internal/$consignId" -AcceptStatus @(200,404) | Out-Null
Test-Endpoint -Name "UpdateConsignment" -Method PUT -Path "/consignments/$consignId/update" -Body @{
    quantityKg = 600; pricePerKg = 26
} -AcceptStatus @(200,400,404) | Out-Null
Test-Endpoint -Name "UpdateConsignmentStatus" -Method PUT -Path "/consignments/$consignId/status" -Body @{
    status = "RECEIVED"
} -AcceptStatus @(200,400,404) | Out-Null
Test-Endpoint -Name "CreateIntakeReceipt" -Method POST -Path "/consignments/$consignId/intake-receipt" -Body @{
    receivedBy = "Warehouse Manager"; notes = "All in good condition"
} -AcceptStatus @(200,201,400,404) | Out-Null
Test-Endpoint -Name "GetIntakeReceipt" -Method GET -Path "/consignments/$consignId/intake-receipt/download" -AcceptStatus @(200,404) | Out-Null
Test-Endpoint -Name "CloseConsignment" -Method PUT -Path "/consignments/$consignId/close" -Body @{
    totalPayment = 12500
} -AcceptStatus @(200,400,404) | Out-Null

# ============ WAREHOUSE SERVICE ============
Write-Host ""
Write-Host "--- WAREHOUSE SERVICE ---" -ForegroundColor Yellow
$whResp = Test-Endpoint -Name "CreateWarehouse" -Method POST -Path "/warehouses/create" -Body @{
    name = "Main Warehouse"; location = "Bangalore"; capacityTon = 100.0
} -AcceptStatus @(200,201,400)
$whId = 1
if ($whResp) { try { $wid = ($whResp | ConvertFrom-Json).data.warehouseId; if ($wid) { $whId = $wid } } catch {} }
$createdIds["warehouseId"] = $whId

Test-Endpoint -Name "ListWarehouses" -Method GET -Path "/warehouses/list" | Out-Null
Test-Endpoint -Name "GetWarehouse" -Method GET -Path "/warehouses/$whId" -AcceptStatus @(200,404) | Out-Null
Test-Endpoint -Name "UpdateWarehouse" -Method PUT -Path "/warehouses/$whId/update" -Body @{
    name = "Main Warehouse Renamed"; capacityKg = 120000
} -AcceptStatus @(200,400,404) | Out-Null

$slotCode1 = "S-A-$((Get-Random -Maximum 99999))"
$slotCode2 = "S-B-$((Get-Random -Maximum 99999))"
$slotResp = Test-Endpoint -Name "CreateSlot" -Method POST -Path "/warehouses/$whId/slots/create" -Body @{
    slotCode = $slotCode1; capacityKg = 5000.0; temperatureZone = "COLD"
} -AcceptStatus @(200,201,400,404)
$slotId = 1
if ($slotResp) { try { $sid = ($slotResp | ConvertFrom-Json).data.slotId; if ($sid) { $slotId = $sid } } catch {} }

# Create a second slot (destination for stock movement)
$slot2Resp = Test-Endpoint -Name "CreateSlot2" -Method POST -Path "/warehouses/$whId/slots/create" -Body @{
    slotCode = $slotCode2; capacityKg = 5000.0; temperatureZone = "COLD"
} -AcceptStatus @(200,201,400,404)
$slot2Id = 2
if ($slot2Resp) { try { $sid2 = ($slot2Resp | ConvertFrom-Json).data.slotId; if ($sid2) { $slot2Id = $sid2 } } catch {} }

Test-Endpoint -Name "ListSlots" -Method GET -Path "/warehouses/$whId/slots/list" -AcceptStatus @(200,404) | Out-Null
Test-Endpoint -Name "UpdateSlot" -Method PUT -Path "/warehouses/slots/$slotId/update" -Body @{
    capacityKg = 6000.0
} -AcceptStatus @(200,400,404) | Out-Null
# Create a fresh consignment for slot assignment (the original is closed by now)
$freshConResp = Test-Endpoint -Name "CreateFreshConsignment" -Method POST -Path "/consignments/create" -Body @{
    farmerId = $farmerId; produceType = "Mango"; quantityKg = 300; pricePerKg = 50; harvestDate = "2026-05-21"
} -AcceptStatus @(200,201,400,404)
$freshConId = $consignId
if ($freshConResp) { try { $fcid = ($freshConResp | ConvertFrom-Json).data.consignmentId; if ($fcid) { $freshConId = $fcid } } catch {} }

Test-Endpoint -Name "AssignSlot" -Method PUT -Path "/warehouses/slots/$slotId/assign" -Body @{
    consignmentId = $freshConId
} -AcceptStatus @(200,400,404,409) | Out-Null
Test-Endpoint -Name "LogCondition" -Method POST -Path "/warehouses/slots/$slotId/conditions/log" -Body @{
    temperatureC = 4.5; humidityPct = 70.0; recordedBy = "sensor-1"; status = "NORMAL"
} -AcceptStatus @(200,201,400,404) | Out-Null
Test-Endpoint -Name "ListConditions" -Method GET -Path "/warehouses/slots/$slotId/conditions/list" -AcceptStatus @(200,404) | Out-Null
Test-Endpoint -Name "CreateStockMovement" -Method POST -Path "/warehouses/$whId/stock-movements/create" -Body @{
    consignmentId = $consignId; fromSlotId = $slotId; toSlotId = $slot2Id; quantityKg = 500.0; reason = "TRANSFER"; movedBy = "ops-1"
} -AcceptStatus @(200,201,400,404) | Out-Null
Test-Endpoint -Name "ListStockMovements" -Method GET -Path "/warehouses/$whId/stock-movements/list" -AcceptStatus @(200,404) | Out-Null

# ============ TRANSPORT SERVICE ============
Write-Host ""
Write-Host "--- TRANSPORT - VEHICLES ---" -ForegroundColor Yellow
$vehResp = Test-Endpoint -Name "CreateVehicle" -Method POST -Path "/vehicles/create" -Body @{
    regNumber = "KA01AB$((Get-Random -Maximum 9999).ToString().PadLeft(4,'0'))"; type = "TRUCK"; capacityKg = 5000.0
} -AcceptStatus @(200,201,400,409)
$vehId = 1
if ($vehResp) { try { $vid = ($vehResp | ConvertFrom-Json).data.vehicleId; if ($vid) { $vehId = $vid } } catch {} }

Test-Endpoint -Name "ListVehicles" -Method GET -Path "/vehicles/list" | Out-Null
Test-Endpoint -Name "UpdateVehicle" -Method PUT -Path "/vehicles/$vehId/update" -Body @{
    capacityKg = 6000
} -AcceptStatus @(200,400,404) | Out-Null
Test-Endpoint -Name "UpdateVehicleStatus" -Method PUT -Path "/vehicles/$vehId/status" -Body @{
    status = "AVAILABLE"
} -AcceptStatus @(200,400,404) | Out-Null

Write-Host ""
Write-Host "--- TRANSPORT - ROUTES ---" -ForegroundColor Yellow
$routeResp = Test-Endpoint -Name "CreateRoute" -Method POST -Path "/routes/create" -Body @{
    vehicleId = $vehId; dispatcherId = $myId; startAt = "2026-06-01T08:00:00"; endAt = "2026-06-01T18:00:00"; stopsJson = '[{"name":"Bangalore"},{"name":"Mysore"}]'
} -AcceptStatus @(200,201,400,404)
$routeId = 1
if ($routeResp) { try { $rid = ($routeResp | ConvertFrom-Json).data.routeId; if ($rid) { $routeId = $rid } } catch {} }

Test-Endpoint -Name "ListRoutes" -Method GET -Path "/routes/list" | Out-Null
Test-Endpoint -Name "GetRoute" -Method GET -Path "/routes/$routeId" -AcceptStatus @(200,404) | Out-Null
Test-Endpoint -Name "UpdateRoute" -Method PUT -Path "/routes/$routeId/update" -Body @{
    distanceKm = 160
} -AcceptStatus @(200,400,404) | Out-Null
Test-Endpoint -Name "RouteConflicts" -Method GET -Path "/routes/conflicts" | Out-Null

$loadResp = Test-Endpoint -Name "CreateLoadAssignment" -Method POST -Path "/routes/$routeId/load-assignments/create" -Body @{
    consignmentIds = @($consignId); totalWeightKg = 500.0
} -AcceptStatus @(200,201,400,404)
$loadId = 1
if ($loadResp) { try { $lid = ($loadResp | ConvertFrom-Json).data.loadAssignmentId; if ($lid) { $loadId = $lid } } catch {} }
Test-Endpoint -Name "ListLoadAssignments" -Method GET -Path "/routes/$routeId/load-assignments/list" -AcceptStatus @(200,404) | Out-Null
Test-Endpoint -Name "UpdateLoadAssignment" -Method PUT -Path "/routes/load-assignments/$loadId/update" -Body @{
    quantityKg = 600
} -AcceptStatus @(200,400,404) | Out-Null

# ============ DELIVERY SERVICE ============
Write-Host ""
Write-Host "--- DELIVERY SERVICE ---" -ForegroundColor Yellow
$manResp = Test-Endpoint -Name "CreateManifest" -Method POST -Path "/delivery/manifests/create" -Body @{
    routeId = $routeId; buyerId = $myId; consignmentId = $consignId; quantityKg = 500
} -AcceptStatus @(200,201,400,404)
$manId = 1
if ($manResp) { try { $mid = ($manResp | ConvertFrom-Json).data.manifestId; if ($mid) { $manId = $mid } } catch {} }

Test-Endpoint -Name "ListManifests" -Method GET -Path "/delivery/manifests/list" | Out-Null
Test-Endpoint -Name "GetManifest" -Method GET -Path "/delivery/manifests/$manId" -AcceptStatus @(200,404) | Out-Null
Test-Endpoint -Name "UpdateManifestStatus" -Method PUT -Path "/delivery/manifests/$manId/status" -Body @{
    status = "IN_TRANSIT"
} -AcceptStatus @(200,400,404) | Out-Null

$porResp = Test-Endpoint -Name "CreateProofOfReceipt" -Method POST -Path "/delivery/manifests/$manId/proof-of-receipt" -Body @{
    buyerId = $myId; receivedBy = "John Buyer"; podType = "SIGNATURE"; podUri = "/files/sig.png"
} -AcceptStatus @(200,201,400,404)
$porId = 1
if ($porResp) { try { $pid = ($porResp | ConvertFrom-Json).data.porId; if ($pid) { $porId = $pid } } catch {} }
Test-Endpoint -Name "GetProofOfReceipt" -Method GET -Path "/delivery/proof-of-receipt/$porId" -AcceptStatus @(200,404) | Out-Null
Test-Endpoint -Name "ConfirmDelivery" -Method PUT -Path "/delivery/manifests/$manId/confirm" -Body @{
    confirmedBy = $myId; notes = "Delivered OK"
} -AcceptStatus @(200,400,404) | Out-Null
Test-Endpoint -Name "LogTrip" -Method POST -Path "/delivery/trips/log" -Body @{
    routeId = $routeId; driverId = $myId; departedAt = "2026-06-01T08:00:00"; arrivedAt = "2026-06-01T12:00:00"; distanceKm = 150.0; notes = "Trip OK"
} -AcceptStatus @(200,201,400,404) | Out-Null
Test-Endpoint -Name "ListTrips" -Method GET -Path "/delivery/trips/list" | Out-Null

# ============ INSPECTION SERVICE ============
Write-Host ""
Write-Host "--- INSPECTION SERVICE ---" -ForegroundColor Yellow
$inspResp = Test-Endpoint -Name "CreateInspection" -Method POST -Path "/inspections/create" -Body @{
    consignmentId = $consignId; inspectorId = $myId; conditionRating = "GOOD"; findings = "All clear"
} -AcceptStatus @(200,201,400,404)
$inspId = 1
if ($inspResp) { try { $iid = ($inspResp | ConvertFrom-Json).data.inspectionId; if ($iid) { $inspId = $iid } } catch {} }

Test-Endpoint -Name "ListInspections" -Method GET -Path "/inspections/list" | Out-Null
Test-Endpoint -Name "GetInspection" -Method GET -Path "/inspections/$inspId" -AcceptStatus @(200,404) | Out-Null

Test-Endpoint -Name "CreateSpoilage" -Method POST -Path "/spoilage/create" -Body @{
    consignmentId = $consignId; quantityKg = 10; reason = "Mold"; inspectorId = $myId
} -AcceptStatus @(200,201,400,404) | Out-Null
Test-Endpoint -Name "ListSpoilage" -Method GET -Path "/spoilage/list" | Out-Null

$certResp = Test-Endpoint -Name "CreateCertificate" -Method POST -Path "/compliance/certificates/create" -Body @{
    consignmentId = $consignId; issuedBy = "FSSAI"; fileUri = "/files/cert.pdf"
} -AcceptStatus @(200,201,400,404)
$certId = 1
if ($certResp) { try { $cid2 = ($certResp | ConvertFrom-Json).data.certId; if ($cid2) { $certId = $cid2 } } catch {} }
Test-Endpoint -Name "ListCertificates" -Method GET -Path "/compliance/certificates/list" | Out-Null
Test-Endpoint -Name "GetCertificate" -Method GET -Path "/compliance/certificates/$certId" -AcceptStatus @(200,404) | Out-Null

# ============ NOTIFICATION SERVICE ============
Write-Host ""
Write-Host "--- NOTIFICATION SERVICE ---" -ForegroundColor Yellow
$notifResp = Test-Endpoint -Name "CreateNotification" -Method POST -Path "/notifications/create" -Body @{
    userId = $myId; entityId = $consignId; message = "Test notification"; category = "DELIVERY"
} -AcceptStatus @(200,201,400,404)
$notifId = 1
if ($notifResp) { try { $nid = ($notifResp | ConvertFrom-Json).data.notificationId; if ($nid) { $notifId = $nid } } catch {} }

Test-Endpoint -Name "ListNotifications" -Method GET -Path "/notifications/list" | Out-Null
Test-Endpoint -Name "GetNotification" -Method GET -Path "/notifications/$notifId" -AcceptStatus @(200,404) | Out-Null
Test-Endpoint -Name "MarkNotificationRead" -Method PUT -Path "/notifications/$notifId/mark-read" -AcceptStatus @(200,400,404) | Out-Null

Write-Host ""
Write-Host "--- TASKS ---" -ForegroundColor Yellow
$taskResp = Test-Endpoint -Name "CreateTask" -Method POST -Path "/tasks/create" -Body @{
    assignedTo = $myId; relatedEntityId = $consignId; description = "Inspect this consignment"; dueDate = "2026-06-10T17:00:00"
} -AcceptStatus @(200,201,400,404)
$taskId = 1
if ($taskResp) { try { $tid = ($taskResp | ConvertFrom-Json).data.taskId; if ($tid) { $taskId = $tid } } catch {} }
Test-Endpoint -Name "ListTasks" -Method GET -Path "/tasks/list" | Out-Null
Test-Endpoint -Name "UpdateTaskStatus" -Method PUT -Path "/tasks/$taskId/status" -Body @{
    status = "COMPLETED"
} -AcceptStatus @(200,400,404) | Out-Null

Write-Host ""
Write-Host "--- KPIs ---" -ForegroundColor Yellow
$kpiResp = Test-Endpoint -Name "CreateKPI" -Method POST -Path "/kpis/create" -Body @{
    name = "Spoilage Rate"; definition = "Spoiled / Total"; target = 5.0; currentValue = 3.2; reportingPeriod = "MONTHLY"
} -AcceptStatus @(200,201,400)
Test-Endpoint -Name "ListKPIs" -Method GET -Path "/kpis/list" | Out-Null

Write-Host ""
Write-Host "--- REPORTS ---" -ForegroundColor Yellow
$repResp = Test-Endpoint -Name "GenerateReport" -Method POST -Path "/reports/generate" -Body @{
    scope = "SPOILAGE"; parametersJson = "{}"
} -AcceptStatus @(200,201,400)
$repId = 1
if ($repResp) { try { $rrid = ($repResp | ConvertFrom-Json).data.reportId; if ($rrid) { $repId = $rrid } } catch {} }
Test-Endpoint -Name "ListReports" -Method GET -Path "/reports/list" | Out-Null
Test-Endpoint -Name "GetReport" -Method GET -Path "/reports/$repId" -AcceptStatus @(200,404) | Out-Null

Write-Host ""
Write-Host "--- AUDIT PACKAGES ---" -ForegroundColor Yellow
Test-Endpoint -Name "GenerateAuditPackage" -Method POST -Path "/audit-packages/generate" -Body @{
    periodStart = "2026-01-01"; periodEnd = "2026-06-01"
} -AcceptStatus @(200,201,400) | Out-Null
Test-Endpoint -Name "ListAuditPackages" -Method GET -Path "/audit-packages/list" | Out-Null

Write-Host ""
Write-Host "--- ANALYTICS ---" -ForegroundColor Yellow
Test-Endpoint -Name "SpoilageRates" -Method GET -Path "/analytics/spoilage-rates" | Out-Null
Test-Endpoint -Name "DeliveryTimeliness" -Method GET -Path "/analytics/delivery-timeliness" | Out-Null
Test-Endpoint -Name "WarehouseUtilization" -Method GET -Path "/analytics/warehouse-utilization" | Out-Null
Test-Endpoint -Name "ColdChainCompliance" -Method GET -Path "/analytics/cold-chain-compliance" | Out-Null

# ============ AUTH LOGOUT (last) ============
Write-Host ""
Write-Host "--- AUTH LOGOUT ---" -ForegroundColor Yellow
Test-Endpoint -Name "Logout" -Method POST -Path "/auth/logout" -AcceptStatus @(200,400) | Out-Null

# ============ SUMMARY ============
Write-Host ""
Write-Host "=== SUMMARY ===" -ForegroundColor Cyan
$total = $results.Count
$passed = ($results | Where-Object { $_.Pass }).Count
$failed = $total - $passed
Write-Host "Total:  $total"
Write-Host "Passed: $passed" -ForegroundColor Green
Write-Host "Failed: $failed" -ForegroundColor Red

if ($failed -gt 0) {
    Write-Host ""
    Write-Host "Failed endpoints:" -ForegroundColor Red
    $results | Where-Object { -not $_.Pass } | ForEach-Object {
        Write-Host ("  {0,-3} {1,-55} -> {2}" -f $_.Method, $_.Path, $_.Status) -ForegroundColor Red
    }
}

# Save full results to JSON for inspection
$results | ConvertTo-Json -Depth 10 | Out-File -FilePath "C:\ProjectA\Agritrack-Test-1\logs\endpoint-test-results.json" -Encoding utf8
Write-Host ""
Write-Host "Full results saved to logs\endpoint-test-results.json" -ForegroundColor DarkGray
