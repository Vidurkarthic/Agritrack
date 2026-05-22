# AgriTrack — Complete Testing Guide

This guide walks you through testing every feature of the AgriTrack platform across all 8 roles. Follow the **happy-path flow** first to see the whole system end-to-end, then dive into **per-role checklists** to exercise every endpoint.

---

## 0. Prerequisites

Verify these are all running:

| Component | URL | Quick check |
|---|---|---|
| MySQL | `localhost:3306` | 7 DBs exist (`agritrack_auth`, `agritrack_farmer`, `agritrack_warehouse`, `agritrack_transport`, `agritrack_delivery`, `agritrack_inspection`, `agritrack_notification`) |
| Eureka | http://localhost:8761 | Dashboard loads, 9 services registered |
| Config Server | http://localhost:8888/auth-service/default | Returns JSON config |
| API Gateway | http://localhost:9191 | Routes traffic to services |
| Angular | http://localhost:4200 | Shows AgriTrack login page |

If anything's down, ask me to "restart the whole app".

---

## 1. Create test users (one per role)

Open **http://localhost:4200** → **Create account**. Register **8 users**, one per role.

| Role | Email | Password | Notes |
|---|---|---|---|
| FARMER | `farmer1@agritrack.com` | `pass1234` | |
| WAREHOUSE | `wh1@agritrack.com` | `pass1234` | |
| DISPATCHER | `disp1@agritrack.com` | `pass1234` | |
| DRIVER | `driver1@agritrack.com` | `pass1234` | |
| INSPECTOR | `insp1@agritrack.com` | `pass1234` | |
| BUYER | `buyer1@agritrack.com` | `pass1234` | |
| ADMIN | `admin1@agritrack.com` | `pass1234` | |
| AUDITOR | `audit1@agritrack.com` | `pass1234` | |

> After each registration you should be redirected to the login page with a green "Account created" message.

---

## 2. End-to-end happy path (THE big test)

This walks the lifecycle of a single consignment from **farm → buyer → audit**. Do these steps in order — many depend on data created in earlier steps.

### Step 1 — Admin bootstrap (warehouses + vehicles)

Login as `admin1@agritrack.com`.

1. **Sidebar → Warehouses → + New Warehouse**
   - Name: `Central Cold Store`, Location: `Chennai`, Capacity: `100` → **Create**
2. **Sidebar → Vehicles → + New Vehicle**
   - Reg Number: `TN-09-AB-1234`, Type: `TRUCK`, Capacity: `5000` → **Create**
   - Repeat for a second vehicle (e.g. `TN-09-CD-5678`, `VAN`, `1500`)
3. **Sidebar → KPIs → + New KPI**
   - Name: `On-time delivery`, Definition: `% deliveries within SLA`, Target: `95`, Current: `0`, Period: `MONTHLY` → **Save**
4. **Sidebar → Users**
   - You should see all 8 users in a table. Try clicking the 🛡️ icon on `driver1` → change role to `DRIVER` (no-op if already DRIVER). The button should work without error.

**Logout** (top-right).

### Step 2 — Warehouse Operator: configure slots

Login as `wh1@agritrack.com`.

1. **Sidebar → Storage Slots**
2. Pick `Central Cold Store` in the dropdown
3. **+ New Slot** → Slot Code: `A1-01`, Capacity: `500` → **Create**
4. Add a second slot `A1-02`, capacity `500`
5. **Logout**.

### Step 3 — Farmer: profile + consignment

Login as `farmer1@agritrack.com`.

1. **Sidebar → My Profile**
   - The form is pre-filled with your login email in **Contact Email** — **don't change it**, it's how the backend links your profile to your account.
   - Add a Farm Location: e.g. `Coimbatore, Tamil Nadu` → **Create**
2. **Sidebar → Consignments → + New Consignment**
   - Produce Type: `Tomato`, Quantity: `100`, Harvest Date: today → **Create**
   - Note the **Consignment ID** (e.g. `#1`)
3. **Sidebar → Intake Receipts** — pick the consignment, click **+ Generate receipt**, accept defaults → **Save**
4. **Logout**.

### Step 4 — Warehouse Operator: assign slot + condition log + movement

Login as `wh1@agritrack.com`.

1. **Storage Slots** → click 🔗 (link) on `A1-01` → enter Consignment ID `1` → **Assign**. Slot turns `OCCUPIED`.
2. **Condition Logs** → pick warehouse + slot `A1-01` → **+ Log Reading** → Temp `4.0`, Humidity `65`, Status `NORMAL` → **Save**
3. **Stock Movements** → pick warehouse → **+ New Movement** → Consignment `1`, Qty `100`, Reason `INBOUND`, To Slot `A1-01` → **Record**
4. **Logout**.

### Step 5 — Inspector: inspect + certify

Login as `insp1@agritrack.com`.

1. **Sidebar → Inspections → + New Inspection**
   - Consignment ID `1`, Rating `GOOD`, Findings `Fresh, no visible damage` → **Save**
2. **Sidebar → Certificates → + Issue Certificate**
   - Consignment `1`, Issued By `Test Inspector`, File URI `cert://consignment-1.pdf` → **Issue**
3. **Logout**.

### Step 6 — Dispatcher: route + load + manifest

Login as `disp1@agritrack.com`.

1. **Sidebar → Routes → + New Route**
   - Vehicle: `TN-09-AB-1234`, Start: tomorrow 09:00, End: tomorrow 17:00
   - **+ Add stop** → Location `Coimbatore Farm Pickup`, Arrive at `tomorrow 10:00`
   - **+ Add stop** → Location `Chennai Buyer Warehouse`, Arrive at `tomorrow 16:00`
   - → **Create**. Note the **Route ID** (e.g. `#1`)
2. **Sidebar → Load Assignments**
   - Pick the route → **+ New Assignment** → Consignment IDs `1`, Total Weight `100` → **Create**
3. **Sidebar → Delivery Manifests → + New Manifest**
   - Pick the route → Consignment IDs `1` → **Create Manifest**. Note the **Manifest ID** (e.g. `#1`)
4. **Sidebar → Route Conflicts** — should show "No route conflicts" (only one route exists)
5. **Logout**.

### Step 7 — Driver: execute manifest + log trip

Login as `driver1@agritrack.com`.

1. **Sidebar → My Manifests** — you should see the manifest with status `PENDING`
2. Click 🔁 (arrows) → set status `IN_TRANSIT` → **Update Status**
3. Click ✏️ (pen) on the same row
   - Buyer ID: the `userId` of `buyer1@agritrack.com` (check it in Admin → Users, e.g. `6`)
   - Received By: `Acme Retail receiving dock`
   - POD Type: `SIGNATURE`
   - POD URI: `signature://manifest-1-2026`
   - → **Capture POR & Mark Delivered**
   - You should see a green confirmation card with the new POR ID
4. **Sidebar → Trip Log → + Log Trip**
   - Route ID: `1`, Departed: today 09:00, Arrived: today 16:00, Distance: `520`, Notes: `Light traffic` → **Log Trip**
5. **Logout**.

### Step 8 — Buyer: confirm receipt

Login as `buyer1@agritrack.com`.

1. **Sidebar → Manifests** — manifest #1 should appear with status `DELIVERED` and an enabled ✅ button
2. Click ✅ → Notes: `All boxes intact, qty matched` → **Confirm Receipt**. Status flips to `CONFIRMED`.
3. **Sidebar → My Receipts** — enter the POR ID from Step 7 (likely `1`) → **Look up** → details appear
4. **Logout**.

### Step 9 — Auditor: review evidence

Login as `audit1@agritrack.com`.

1. **Sidebar → Audit Logs** — append-only event trail
2. **Sidebar → Audit Packages → + Generate Package**
   - Period Start: 30 days ago, Period End: today → **Generate**
3. **Sidebar → Certificates** — read-only view of the certificate the inspector issued
4. **Sidebar → Reports** — initially empty (admin generates these)
5. **Logout**.

### Step 10 — Inspector: record spoilage (optional negative-path test)

Create a second consignment as Farmer (e.g. `Mango / 50kg`), then as Inspector:

1. **Sidebar → Spoilage Records → + Record Spoilage**
   - Consignment ID `2`, Quantity `5`, Reason `Heat exposure in transit` → **Record**
2. Switch to the Farmer account → **Consignments** — consignment #2 status should now be `SPOILED` (auto-updated by the spoilage record).

🎉 **You've now exercised every major feature.**

---

## 3. Per-role checklist (every sidebar item)

If you want to verify every individual feature, use these checklists. Each item lists the **action**, the **endpoint** it hits, and what success looks like.

### 🌾 FARMER (`farmer1@agritrack.com`)

| Sidebar | Action | Endpoint | Expected |
|---|---|---|---|
| Dashboard | Load | `GET /farmers/me` + `GET /consignments/list` | Stat cards + recent consignments table |
| My Profile | Create | `POST /farmers/register` | "Profile created" banner; form switches to "Update" mode |
| My Profile | Update | `PUT /farmers/{id}/update` | "Profile updated" banner |
| Consignments | Create | `POST /consignments/create` | New row appears |
| Consignments | Edit | `PUT /consignments/{id}/update` | Row reflects changes |
| Consignments | Change Status (🔁) | `PUT /consignments/{id}/status` | Status badge updates color |
| Consignments | Close (📦) | `PUT /consignments/{id}/close` | Status flips to `CLOSED` |
| Intake Receipts | Generate | `POST /consignments/{id}/intake-receipt` | Receipt details appear |
| Intake Receipts | View | `GET /consignments/{id}/intake-receipt/download` | Receipt details appear |
| Payments | Load | `GET /farmers/{id}/payments` | Table of payments (empty until backend creates them) |
| Notifications | Mark read | `PUT /notifications/{id}/mark-read` | Item visually marked read |

### 🏬 WAREHOUSE OPERATOR (`wh1@agritrack.com`)

| Sidebar | Action | Endpoint | Expected |
|---|---|---|---|
| Dashboard | Load | `GET /warehouses/list` | Stat cards + warehouse overview |
| Storage Slots | Create | `POST /warehouses/{id}/slots/create` | New slot row |
| Storage Slots | Edit | `PUT /warehouses/slots/{id}/update` | Updated row |
| Storage Slots | Assign (🔗) | `PUT /warehouses/slots/{id}/assign` | Slot turns `OCCUPIED`, shows consignment ID |
| Condition Logs | Log | `POST /warehouses/slots/{id}/conditions/log` | New log row |
| Condition Logs | List | `GET /warehouses/slots/{id}/conditions/list` | History table |
| Stock Movements | Record | `POST /warehouses/{id}/stock-movements/create` | New movement row |
| Notifications | View | `GET /notifications/list` | Filtered to your user |

> **NOTE**: WAREHOUSE has no "Warehouses" sidebar item — warehouse CRUD is owned by ADMIN.

### 🚚 DISPATCHER (`disp1@agritrack.com`)

| Sidebar | Action | Endpoint | Expected |
|---|---|---|---|
| Dashboard | Load | `GET /routes/list`, `/vehicles/list`, `/routes/conflicts` | Stat cards + recent routes |
| Routes | Create | `POST /routes/create` | New route row with stops |
| Routes | Edit (✏️) | `PUT /routes/{id}/update` | Updated. **Verify the times stay correct** after edit (the timezone bug is fixed). |
| Load Assignments | Create | `POST /routes/{id}/load-assignments/create` | New assignment row |
| Load Assignments | List | `GET /routes/{id}/load-assignments/list` | All DB assignments for the route appear |
| Load Assignments | Edit (✏️) | `PUT /routes/load-assignments/{id}/update` | Status enum: `ASSIGNED, LOADED, IN_TRANSIT, DELIVERED, CANCELLED` |
| Delivery Manifests | Create | `POST /delivery/manifests/create` | New manifest row, status `PENDING` |
| Delivery Manifests | List | `GET /delivery/manifests/list` | All manifests |
| Route Conflicts | Load | `GET /routes/conflicts` | Empty if no overlapping vehicle bookings |

> **NOTE**: DISPATCHER has no "Vehicles" sidebar item — vehicle CRUD is owned by ADMIN.

### 🚛 DRIVER (`driver1@agritrack.com`)

| Sidebar | Action | Endpoint | Expected |
|---|---|---|---|
| Dashboard | Load | `GET /delivery/manifests/list`, `/delivery/trips/list` | Stat cards + active manifests |
| My Manifests | Update Status (🔁) | `PUT /delivery/manifests/{id}/status` | Statuses: `DRAFT, ISSUED, IN_TRANSIT, DELIVERED, CLOSED` |
| My Manifests | Capture POR (✏️) | `POST /delivery/manifests/{id}/proof-of-receipt` | Green confirmation card, manifest auto-marked `DELIVERED` |
| Trip Log | Log Trip | `POST /delivery/trips/log` | New row; total distance updates |
| Trip Log | List | `GET /delivery/trips/list` | Filtered to current driver only |

### 🔍 INSPECTOR (`insp1@agritrack.com`)

| Sidebar | Action | Endpoint | Expected |
|---|---|---|---|
| Dashboard | Load | All three inspection list endpoints | Stat cards |
| Inspections | Create | `POST /inspections/create` | New inspection; ratings: `EXCELLENT, GOOD, FAIR, POOR` |
| Inspections | List | `GET /inspections/list` | Table |
| Spoilage Records | Record | `POST /spoilage/create` | Row appears **and** consignment auto-flips to `SPOILED` |
| Spoilage Records | List | `GET /spoilage/list` | History |
| Certificates | Issue | `POST /compliance/certificates/create` | Cert row, status `ACTIVE` |
| Certificates | List | `GET /compliance/certificates/list` | Table |

### 🛒 BUYER (`buyer1@agritrack.com`)

| Sidebar | Action | Endpoint | Expected |
|---|---|---|---|
| Dashboard | Load | `GET /delivery/manifests/list` | Stat cards + awaiting-confirm banner |
| Manifests | List | `GET /delivery/manifests/list` | Table |
| Manifests | Confirm (✅) | `PUT /delivery/manifests/{id}/confirm` | Only enabled when status is `DELIVERED`. Status flips to `CONFIRMED`. |
| My Receipts | Lookup by ID | `GET /delivery/proof-of-receipt/{id}` | POR details panel |

### 🛠️ ADMIN (`admin1@agritrack.com`)

| Sidebar | Action | Endpoint | Expected |
|---|---|---|---|
| Dashboard | Load | Multiple | Stat cards + users-by-role breakdown |
| Users | List | `GET /auth/users/list` | All 8+ users |
| Users | Edit profile (✏️) | `PUT /auth/users/{id}/update` | Name/email/phone updated |
| Users | Change role (🛡️) | `PUT /auth/users/{id}/role` | Role updates |
| Warehouses | Create | `POST /warehouses/create` | New row |
| Warehouses | Edit | `PUT /warehouses/{id}/update` | Status: `ACTIVE, INACTIVE, MAINTENANCE` |
| Vehicles | Create | `POST /vehicles/create` | New row |
| Vehicles | Edit (✏️) | `PUT /vehicles/{id}/update` | All fields editable incl. status |
| Vehicles | Change status (🔁) | `PUT /vehicles/{id}/status` | Status: `AVAILABLE, IN_TRANSIT, MAINTENANCE, RETIRED` |
| Reports | Generate | `POST /reports/generate` | Scopes: `SPOILAGE, DELIVERY, WAREHOUSE` |
| Reports | List | `GET /reports/list` | Table |
| KPIs | Create | `POST /kpis/create` | New KPI card with progress bar |
| KPIs | List | `GET /kpis/list` | Cards |
| Audit Logs | List | `GET /auth/audit-logs` | Append-only events |

### 📋 AUDITOR (`audit1@agritrack.com`)

| Sidebar | Action | Endpoint | Expected |
|---|---|---|---|
| Dashboard | Load | Multiple | Stat cards |
| Audit Logs | List | `GET /auth/audit-logs` | Read-only |
| Audit Packages | Generate | `POST /audit-packages/generate` | New package |
| Audit Packages | List | `GET /audit-packages/list` | Table |
| Certificates | List | `GET /compliance/certificates/list` | Read-only |
| Reports | List | `GET /reports/list` | Read-only |

---

## 4. RBAC + auth guard tests

| Test | Steps | Expected |
|---|---|---|
| Anonymous bounce | Logout. Try going directly to http://localhost:4200/admin | Redirected to `/login` |
| Wrong-role bounce | Login as FARMER. Try going directly to http://localhost:4200/admin | Redirected back to `/farmer` |
| Token persistence | Login. Close & re-open the browser tab. Visit `/farmer` | Should land on dashboard without re-login (JWT stored in localStorage) |
| Logout clears state | Login. Logout. Try `/farmer` | Redirected to `/login` |
| 401 auto-logout | Stop the auth-service. Try any action that requires the API | Auto-redirected to `/login` |
| Invalid login | Try login with wrong password | "Invalid email or password" error appears |

---

## 5. Field validation tests

| Form | Try | Expected |
|---|---|---|
| Login | Empty submit | Field errors appear, no API call |
| Login | Invalid email format | "Valid email required" |
| Login | Password < 4 chars | "Password required (min 4)" |
| Register | Submit with empty role | Form blocks; role defaults to `FARMER` |
| Consignment | Quantity 0 or negative | Form blocks |
| Slot Assign | Empty consignment ID | Form blocks |
| Condition Log | Humidity > 100 or < 0 | Form blocks (HTML5 validation) |
| Trip Log | Negative distance | Form blocks |

---

## 6. Status enum quick reference

If an action returns "Invalid status", check you're picking one of these:

| Entity | Valid statuses |
|---|---|
| Consignment | `CREATED, IN_TRANSIT, AT_WAREHOUSE, INSPECTED, SPOILED, DELIVERED, CLOSED` |
| Warehouse | `ACTIVE, INACTIVE, MAINTENANCE` |
| Storage Slot | `AVAILABLE, OCCUPIED, MAINTENANCE, OUT_OF_SERVICE` |
| Vehicle | `AVAILABLE, IN_TRANSIT, MAINTENANCE, RETIRED` |
| Route Plan | `PLANNED, IN_PROGRESS, COMPLETED, CANCELLED` |
| Load Assignment | `ASSIGNED, LOADED, IN_TRANSIT, DELIVERED, CANCELLED` |
| Delivery Manifest | `DRAFT, ISSUED, IN_TRANSIT, DELIVERED, CLOSED` |
| Inspection | `COMPLETED, PENDING` |
| Inspection Rating | `EXCELLENT, GOOD, FAIR, POOR` |
| Certificate | `ACTIVE, EXPIRED, REVOKED` |
| Notification | `READ, UNREAD` |
| Task | `PENDING, IN_PROGRESS, COMPLETED` |
| Report Scope | `SPOILAGE, DELIVERY, WAREHOUSE` |
| Notification Category | `CONSIGNMENT, WAREHOUSE, TRANSPORT, DELIVERY` |
| POD Type | `PHOTO, SIGNATURE` |

---

## 7. Common gotchas

| Issue | Fix |
|---|---|
| Farmer profile says "Create" even though row exists in DB | `contactInfo` doesn't match the login email. Update the DB row or recreate. |
| Login fails after backend restart with "Invalid email or password" | Stale Eureka cache or a zombie auth-service. Restart the backend ("restart everything"). |
| Routes show wrong start/end times after edit | This is fixed — if you see it, hard-refresh the browser to load the new JS. |
| Load Assignments page is empty | Pick a route from the dropdown; assignments are scoped per route. |
| Driver POR creation fails with 400 | Buyer ID must be a real user ID from the DB. Check Admin → Users. |
| Spoilage record doesn't change consignment status | The inspection-service calls farmer-service via Feign. Make sure both are UP. |
| 503 from gateway | A microservice is down or its Eureka registration is stale. Wait 30 s or restart. |

---

## 8. API smoke test (optional, PowerShell)

If you want to verify the backend independently of the UI, paste this into PowerShell:

```powershell
# 1. Login
$login = Invoke-RestMethod -Uri "http://localhost:9191/auth/login" -Method POST `
  -ContentType "application/json" `
  -Body '{"email":"admin1@agritrack.com","password":"pass1234"}'
$token = $login.data.token
$headers = @{ Authorization = "Bearer $token" }

# 2. Spot-check one endpoint per service
Invoke-RestMethod -Uri "http://localhost:9191/auth/users/list"           -Headers $headers | Select-Object -ExpandProperty data | Measure-Object | Select-Object Count
Invoke-RestMethod -Uri "http://localhost:9191/farmers/me"                -Headers $headers
Invoke-RestMethod -Uri "http://localhost:9191/warehouses/list"           -Headers $headers | Select-Object -ExpandProperty data | Measure-Object | Select-Object Count
Invoke-RestMethod -Uri "http://localhost:9191/vehicles/list"             -Headers $headers | Select-Object -ExpandProperty data | Measure-Object | Select-Object Count
Invoke-RestMethod -Uri "http://localhost:9191/routes/list"               -Headers $headers | Select-Object -ExpandProperty data | Measure-Object | Select-Object Count
Invoke-RestMethod -Uri "http://localhost:9191/delivery/manifests/list"   -Headers $headers | Select-Object -ExpandProperty data | Measure-Object | Select-Object Count
Invoke-RestMethod -Uri "http://localhost:9191/inspections/list"          -Headers $headers | Select-Object -ExpandProperty data | Measure-Object | Select-Object Count
Invoke-RestMethod -Uri "http://localhost:9191/notifications/list"        -Headers $headers | Select-Object -ExpandProperty data | Measure-Object | Select-Object Count
```

Each call should return a count (≥ 0). Any 401/403/503 means that service has an issue.

---

## 9. What's NOT included (known scope gaps)

These are out of scope of the current build — let me know if you want any added:

- **File upload** for inspection photos / POD images — the backend accepts a `fileUri` string but there's no file uploader UI; you paste a URI.
- **Tasks UI** — `TaskService` is wired (notifications service handles tasks) but no dedicated UI page yet.
- **Analytics dashboards** — endpoints exist (`/analytics/spoilage-rates`, `/analytics/delivery-timeliness`, etc.) but no charts. Backend returns stub data anyway.
- **Real-time updates** — the UI doesn't push-update; you click Refresh.
- **CSV import** — backend doesn't expose it in MVP.

---

Happy testing! If anything breaks, copy the error message and I'll investigate.
