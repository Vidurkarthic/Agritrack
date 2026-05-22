package com.agritrack.notificationservice.controller;
import com.agritrack.notificationservice.api.ApiResponse;
import com.agritrack.notificationservice.dto.request.*;
import com.agritrack.notificationservice.dto.response.*;
import com.agritrack.notificationservice.entity.*;
import com.agritrack.notificationservice.exception.ResourceNotFoundException;
import com.agritrack.notificationservice.feign.AuthServiceClient;
import com.agritrack.notificationservice.repository.*;
import com.agritrack.notificationservice.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController @RequiredArgsConstructor
public class NotificationServiceController {
    private final NotificationRepository notifRepo;
    private final TaskRepository taskRepo;
    private final KPIRepository kpiRepo;
    private final ReportRepository reportRepo;
    private final AuditPackageRepository auditPkgRepo;
    private final AuthServiceClient authClient;
    private final JwtTokenProvider jwtTokenProvider;

    private String getUserName(Long id) { try { Map<String,Object> u = authClient.getUserById(id); return u != null ? (String)u.get("name") : "Unknown"; } catch(Exception e) { return "Unknown"; } }

    // Notifications
    @PostMapping("/notifications/create") public ResponseEntity<ApiResponse<NotificationResponse>> createNotif(@RequestBody NotificationCreateRequest req) {
        Notification n = new Notification(); n.setUserId(req.getUserId()); n.setEntityId(req.getEntityId());
        n.setMessage(req.getMessage()); n.setCategory(Notification.NotificationCategory.valueOf(req.getCategory()));
        n.setStatus(Notification.Status.UNREAD); Notification saved = notifRepo.save(n);
        NotificationResponse r = new NotificationResponse(); r.setNotificationId(saved.getNotificationId());
        r.setUserId(saved.getUserId()); r.setUserName(getUserName(saved.getUserId()));
        r.setEntityId(saved.getEntityId()); r.setMessage(saved.getMessage());
        r.setCategory(saved.getCategory().name()); r.setStatus(saved.getStatus().name()); r.setCreatedAt(saved.getCreatedAt());
        return new ResponseEntity<>(new ApiResponse<>(true, "Notification created", r), HttpStatus.CREATED); }
    @GetMapping("/notifications/list") public ResponseEntity<ApiResponse<List<NotificationResponse>>> allNotifs() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Notifications fetched", notifRepo.findAll().stream().map(n -> {
            NotificationResponse r = new NotificationResponse(); r.setNotificationId(n.getNotificationId()); r.setUserId(n.getUserId());
            r.setEntityId(n.getEntityId()); r.setMessage(n.getMessage()); r.setCategory(n.getCategory().name());
            r.setStatus(n.getStatus().name()); r.setCreatedAt(n.getCreatedAt()); return r; }).collect(Collectors.toList()))); }
    @GetMapping("/notifications/{id}") public ResponseEntity<ApiResponse<NotificationResponse>> getNotif(@PathVariable Long id) {
        Notification n = notifRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Notification", "id", id));
        NotificationResponse r = new NotificationResponse(); r.setNotificationId(n.getNotificationId()); r.setUserId(n.getUserId());
        r.setUserName(getUserName(n.getUserId())); r.setMessage(n.getMessage()); r.setCategory(n.getCategory().name());
        r.setStatus(n.getStatus().name()); r.setCreatedAt(n.getCreatedAt());
        return ResponseEntity.ok(new ApiResponse<>(true, "Notification fetched", r)); }
    @PutMapping("/notifications/{id}/mark-read") public ResponseEntity<ApiResponse<NotificationResponse>> markRead(@PathVariable Long id) {
        Notification n = notifRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Notification", "id", id));
        n.setStatus(Notification.Status.READ); notifRepo.save(n);
        NotificationResponse r = new NotificationResponse(); r.setNotificationId(n.getNotificationId()); r.setStatus("READ");
        return ResponseEntity.ok(new ApiResponse<>(true, "Marked as read", r)); }

    // Tasks
    @PostMapping("/tasks/create") public ResponseEntity<ApiResponse<TaskResponse>> createTask(@RequestBody TaskCreateRequest req) {
        Task t = new Task(); t.setAssignedTo(req.getAssignedTo()); t.setRelatedEntityId(req.getRelatedEntityId());
        t.setDescription(req.getDescription()); t.setDueDate(req.getDueDate()); t.setStatus(Task.TaskStatus.PENDING);
        Task saved = taskRepo.save(t);
        TaskResponse r = new TaskResponse(); r.setTaskId(saved.getTaskId()); r.setAssignedTo(saved.getAssignedTo());
        r.setAssignedToName(getUserName(saved.getAssignedTo())); r.setRelatedEntityId(saved.getRelatedEntityId());
        r.setDescription(saved.getDescription()); r.setDueDate(saved.getDueDate()); r.setStatus(saved.getStatus().name());
        return new ResponseEntity<>(new ApiResponse<>(true, "Task created", r), HttpStatus.CREATED); }
    @GetMapping("/tasks/list") public ResponseEntity<ApiResponse<List<TaskResponse>>> allTasks() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Tasks fetched", taskRepo.findAll().stream().map(t -> {
            TaskResponse r = new TaskResponse(); r.setTaskId(t.getTaskId()); r.setAssignedTo(t.getAssignedTo());
            r.setDescription(t.getDescription()); r.setDueDate(t.getDueDate()); r.setStatus(t.getStatus().name()); return r;
        }).collect(Collectors.toList()))); }
    @PutMapping("/tasks/{id}/status") public ResponseEntity<ApiResponse<TaskResponse>> updateTaskStatus(@PathVariable Long id, @RequestBody TaskStatusRequest req) {
        Task t = taskRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Task", "id", id));
        t.setStatus(Task.TaskStatus.valueOf(req.getStatus())); taskRepo.save(t);
        TaskResponse r = new TaskResponse(); r.setTaskId(t.getTaskId()); r.setStatus(t.getStatus().name());
        return ResponseEntity.ok(new ApiResponse<>(true, "Task status updated", r)); }
    @DeleteMapping("/tasks/{id}/delete") public ResponseEntity<ApiResponse<Void>> deleteTask(@PathVariable Long id) {
        taskRepo.delete(taskRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Task", "id", id)));
        return ResponseEntity.ok(new ApiResponse<>(true, "Task deleted")); }

    // KPIs
    @PostMapping("/kpis/create") public ResponseEntity<ApiResponse<KPIResponse>> createKPI(@RequestBody KPICreateRequest req) {
        KPI k = new KPI(); k.setName(req.getName()); k.setDefinition(req.getDefinition()); k.setTarget(req.getTarget());
        k.setCurrentValue(req.getCurrentValue()); k.setReportingPeriod(req.getReportingPeriod()); KPI saved = kpiRepo.save(k);
        KPIResponse r = new KPIResponse(); r.setKpiId(saved.getKpiId()); r.setName(saved.getName());
        r.setDefinition(saved.getDefinition()); r.setTarget(saved.getTarget()); r.setCurrentValue(saved.getCurrentValue());
        r.setReportingPeriod(saved.getReportingPeriod());
        return new ResponseEntity<>(new ApiResponse<>(true, "KPI created", r), HttpStatus.CREATED); }
    @GetMapping("/kpis/list") public ResponseEntity<ApiResponse<List<KPIResponse>>> allKPIs() {
        return ResponseEntity.ok(new ApiResponse<>(true, "KPIs fetched", kpiRepo.findAll().stream().map(k -> {
            KPIResponse r = new KPIResponse(); r.setKpiId(k.getKpiId()); r.setName(k.getName()); r.setDefinition(k.getDefinition());
            r.setTarget(k.getTarget()); r.setCurrentValue(k.getCurrentValue()); r.setReportingPeriod(k.getReportingPeriod()); return r;
        }).collect(Collectors.toList()))); }

    // Reports
    @PostMapping("/reports/generate") public ResponseEntity<ApiResponse<ReportResponse>> generateReport(@RequestBody ReportGenerateRequest req) {
        Report rpt = new Report(); rpt.setScope(Report.ReportScope.valueOf(req.getScope()));
        rpt.setParametersJson(req.getParametersJson()); rpt.setGeneratedBy(jwtTokenProvider.getCurrentUserEmail());
        rpt.setGeneratedAt(LocalDateTime.now()); rpt.setMetricsJson("{}"); Report saved = reportRepo.save(rpt);
        ReportResponse r = new ReportResponse(); r.setReportId(saved.getReportId()); r.setScope(saved.getScope().name());
        r.setParametersJson(saved.getParametersJson()); r.setMetricsJson(saved.getMetricsJson());
        r.setGeneratedBy(saved.getGeneratedBy()); r.setGeneratedAt(saved.getGeneratedAt());
        return new ResponseEntity<>(new ApiResponse<>(true, "Report generated", r), HttpStatus.CREATED); }
    @GetMapping("/reports/list") public ResponseEntity<ApiResponse<List<ReportResponse>>> allReports() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Reports fetched", reportRepo.findAll().stream().map(rpt -> {
            ReportResponse r = new ReportResponse(); r.setReportId(rpt.getReportId()); r.setScope(rpt.getScope().name());
            r.setGeneratedBy(rpt.getGeneratedBy()); r.setGeneratedAt(rpt.getGeneratedAt()); return r;
        }).collect(Collectors.toList()))); }
    @GetMapping("/reports/{id}") public ResponseEntity<ApiResponse<ReportResponse>> getReport(@PathVariable Long id) {
        Report rpt = reportRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Report", "id", id));
        ReportResponse r = new ReportResponse(); r.setReportId(rpt.getReportId()); r.setScope(rpt.getScope().name());
        r.setParametersJson(rpt.getParametersJson()); r.setMetricsJson(rpt.getMetricsJson());
        r.setGeneratedBy(rpt.getGeneratedBy()); r.setGeneratedAt(rpt.getGeneratedAt());
        return ResponseEntity.ok(new ApiResponse<>(true, "Report fetched", r)); }

    // Audit Packages
    @PostMapping("/audit-packages/generate") public ResponseEntity<ApiResponse<AuditPackageResponse>> generateAuditPkg(@RequestBody AuditPackageGenerateRequest req) {
        AuditPackage p = new AuditPackage(); p.setPeriodStart(req.getPeriodStart()); p.setPeriodEnd(req.getPeriodEnd());
        p.setGeneratedAt(LocalDateTime.now()); p.setContentsJson("{}"); AuditPackage saved = auditPkgRepo.save(p);
        AuditPackageResponse r = new AuditPackageResponse(); r.setPackageId(saved.getPackageId());
        r.setPeriodStart(saved.getPeriodStart()); r.setPeriodEnd(saved.getPeriodEnd());
        r.setContentsJson(saved.getContentsJson()); r.setGeneratedAt(saved.getGeneratedAt());
        return new ResponseEntity<>(new ApiResponse<>(true, "Audit package generated", r), HttpStatus.CREATED); }
    @GetMapping("/audit-packages/list") public ResponseEntity<ApiResponse<List<AuditPackageResponse>>> allAuditPkgs() {
        return ResponseEntity.ok(new ApiResponse<>(true, "Audit packages fetched", auditPkgRepo.findAll().stream().map(p -> {
            AuditPackageResponse r = new AuditPackageResponse(); r.setPackageId(p.getPackageId());
            r.setPeriodStart(p.getPeriodStart()); r.setPeriodEnd(p.getPeriodEnd()); r.setGeneratedAt(p.getGeneratedAt()); return r;
        }).collect(Collectors.toList()))); }

    // Analytics (simplified)
    @GetMapping("/analytics/spoilage-rates") public ResponseEntity<ApiResponse<List<SpoilageRateResponse>>> spoilageRates() { return ResponseEntity.ok(new ApiResponse<>(true, "Spoilage rates fetched", List.of())); }
    @GetMapping("/analytics/delivery-timeliness") public ResponseEntity<ApiResponse<DeliveryTimelinessResponse>> deliveryTimeliness() {
        DeliveryTimelinessResponse r = new DeliveryTimelinessResponse(); r.setPeriod("ALL");
        return ResponseEntity.ok(new ApiResponse<>(true, "Delivery timeliness fetched", r)); }
    @GetMapping("/analytics/warehouse-utilization") public ResponseEntity<ApiResponse<List<WarehouseUtilizationResponse>>> warehouseUtil() { return ResponseEntity.ok(new ApiResponse<>(true, "Warehouse utilization fetched", List.of())); }
    @GetMapping("/analytics/cold-chain-compliance") public ResponseEntity<ApiResponse<List<ColdChainComplianceResponse>>> coldChain() { return ResponseEntity.ok(new ApiResponse<>(true, "Cold chain compliance fetched", List.of())); }
}
