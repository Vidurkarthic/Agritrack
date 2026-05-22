package com.agritrack.notificationservice.dto.response;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
public class TaskResponse {

    private Long taskId;
    private Long assignedTo;
    private String assignedToName;
    private Long relatedEntityId;
    private String description;
    private LocalDate dueDate;
    private String status;
}