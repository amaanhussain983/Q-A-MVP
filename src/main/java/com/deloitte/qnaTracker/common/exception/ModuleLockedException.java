package com.deloitte.qnaTracker.common.exception;

public class ModuleLockedException extends RuntimeException {
    public ModuleLockedException(String message) {
        super(message);
    }
}
