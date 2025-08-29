package com.danielrodriguez.currency_converter_service.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ConversionRequest {
    private String from;
    private String to;
    private double amount;
}
