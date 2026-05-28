package com.agritrack.authservice.mapper;

import com.agritrack.authservice.dto.response.AuditLogResponse;
import com.agritrack.authservice.entity.AuditLog;
import org.springframework.stereotype.Component;

@Component
public class AuditLogMapper {
    public AuditLogResponse toResponse(AuditLog log) {
        AuditLogResponse r = new AuditLogResponse();
        r.setAuditId(log.getAuditId());
        r.setUserId(log.getUser().getUserId());
        r.setUserName(log.getUser().getName());
        r.setAction(log.getAction());
        r.setResourceType(log.getResourceType());
        r.setResourceId(log.getResourceId());
        r.setDetails(log.getDetails());
        r.setTimestamp(log.getTimestamp());
        return r;
    }
}
