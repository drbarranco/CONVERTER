package com.danielrodriguez.currency_converter_service.controller;

import org.springframework.web.bind.annotation.*;

import com.danielrodriguez.currency_converter_service.model.ConversionRequest;
import com.danielrodriguez.currency_converter_service.model.ConversionResponse;
import com.danielrodriguez.currency_converter_service.service.CurrencyConversionService;

/**
 * ConvertController handles requests for currency conversion.
 * It uses the CurrencyConversionService to perform the conversion.
 */
@CrossOrigin(origins = "*") // Allow requests from any origin
@RestController
@RequestMapping("/api")
public class ConvertController {

    private final CurrencyConversionService converterService;

    public ConvertController(CurrencyConversionService converterService) {
        this.converterService = converterService;
    }

    @PostMapping("/convert")
    public ConversionResponse convertCurrency(@RequestBody ConversionRequest request) {
        return converterService.convert(
            request.getFrom().toUpperCase(),
            request.getTo().toUpperCase(),
            request.getAmount()
        );
    }

}
