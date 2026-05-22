package com.agritrack.notificationservice.exception;

public class InvalidStatusTransitionException extends RuntimeException {
    public InvalidStatusTransitionException(String entity, String currentStatus, String targetStatus) {
        super(String.format("Cannot transition %s from '%s' to '%s'", entity, currentStatus, targetStatus));
    }
}
