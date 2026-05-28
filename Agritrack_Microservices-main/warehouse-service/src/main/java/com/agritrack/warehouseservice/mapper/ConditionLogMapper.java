package com.agritrack.warehouseservice.mapper;

import com.agritrack.warehouseservice.dto.request.ConditionLogRequest;
import com.agritrack.warehouseservice.dto.response.ConditionLogResponse;
import com.agritrack.warehouseservice.entity.ConditionLog;
import com.agritrack.warehouseservice.entity.StorageSlot;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;

@Component
public class ConditionLogMapper {
    public ConditionLog toEntity(ConditionLogRequest req, StorageSlot slot) {
        ConditionLog l = new ConditionLog();
        l.setStorageSlot(slot);
        l.setTemperatureC(req.getTemperatureC());
        l.setHumidityPct(req.getHumidityPct());
        l.setRecordedBy(req.getRecordedBy());
        l.setRecordedAt(LocalDateTime.now());
        l.setStatus(ConditionLog.Status.valueOf(req.getStatus()));
        return l;
    }

    public ConditionLogResponse toResponse(ConditionLog l) {
        ConditionLogResponse r = new ConditionLogResponse();
        r.setLogId(l.getLogId());
        r.setSlotId(l.getStorageSlot().getSlotId());
        r.setSlotCode(l.getStorageSlot().getSlotCode());
        r.setRecordedAt(l.getRecordedAt());
        r.setTemperatureC(l.getTemperatureC());
        r.setHumidityPct(l.getHumidityPct());
        r.setRecordedBy(l.getRecordedBy());
        r.setStatus(l.getStatus().name());
        return r;
    }
}
