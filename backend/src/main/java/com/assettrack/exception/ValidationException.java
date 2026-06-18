package com.assettrack.exception;

import java.util.Map;

public class ValidationException extends RuntimeException {

    private final Map<String, String> errors;

    public ValidationException(String message) {
        super(message);
        this.errors = Map.of();
    }

    public ValidationException(String message, Map<String, String> errors) {
        super(message);
        this.errors = errors != null ? Map.copyOf(errors) : Map.of();
    }

    public Map<String, String> getErrors() {
        return errors;
    }
}
