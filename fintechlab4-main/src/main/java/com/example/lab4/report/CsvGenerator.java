package com.example.lab4.report;

import java.util.*;

public class CsvGenerator {

    public static byte[] generate(List<Map<String, String>> data) {

        StringBuilder sb = new StringBuilder();

        if (data.isEmpty()) return "".getBytes();

        // Header
        sb.append(String.join(",", data.get(0).keySet())).append("\n");

        for (Map<String, String> row : data) {
            sb.append(String.join(",", row.values())).append("\n");
        }

        return sb.toString().getBytes();
    }
}