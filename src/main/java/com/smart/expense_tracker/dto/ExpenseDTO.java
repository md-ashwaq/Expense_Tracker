package com.smart.expense_tracker.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class ExpenseDTO {
    private Long id;
    private String description;
    private Double amount;
    private String category;
    private LocalDate date;
}