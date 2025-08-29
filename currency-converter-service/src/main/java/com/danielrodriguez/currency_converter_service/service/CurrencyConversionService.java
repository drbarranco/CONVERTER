package com.danielrodriguez.currency_converter_service.service;

import com.danielrodriguez.currency_converter_service.model.ConversionResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class CurrencyConversionService {

    private final RestTemplate restTemplate = new RestTemplate();
    private final String API_KEY = "b2ad7862a91b4a043d1052aa";
    private final String API_URL = "https://v6.exchangerate-api.com/v6/" + API_KEY + "/latest/{base}";

    @SuppressWarnings("unchecked")
    public ConversionResponse convert(String from, String to, double amount) {
        Map<String, Object> response = restTemplate.getForObject(API_URL, Map.class, from.toUpperCase());

        if (response == null || !response.containsKey("conversion_rates")) {
            throw new RuntimeException("API response is invalid or missing conversion_rates.");
        }

        Map<String, Object> rates = (Map<String, Object>) response.get("conversion_rates");
        Object rateObj = rates.get(to.toUpperCase());

        if (!(rateObj instanceof Number)) {
            throw new IllegalArgumentException("Invalid target currency: " + to);
        }

        double rate = ((Number) rateObj).doubleValue();
        double convertedAmount = amount * rate;

        return new ConversionResponse(from.toUpperCase(), to.toUpperCase(), amount, convertedAmount, rate);
    }
}
