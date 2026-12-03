package com.deloitte.qnaTracker.common.enums;

public enum Designation {
    INTERN_MANAGEMENT_TRAINEE("Intern/Management Trainee"),
    ANALYST("Analyst"),
    CONSULTANT("Consultant"),
    SENIOR_CONSULTANT("Senior Consultant"),
    MANAGER("Manager");

    private final String label;

    Designation(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
