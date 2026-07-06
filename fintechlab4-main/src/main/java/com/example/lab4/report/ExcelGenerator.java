package com.example.lab4.report;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import java.io.ByteArrayOutputStream;
import java.util.*;

public class ExcelGenerator {

    public static byte[] generate(List<Map<String, String>> data) {

        try (Workbook wb = new XSSFWorkbook()) {

            Sheet sheet = wb.createSheet("Report");

            if (!data.isEmpty()) {
                Row header = sheet.createRow(0);
                int col = 0;

                for (String key : data.get(0).keySet())
                    header.createCell(col++).setCellValue(key);

                int rowNum = 1;

                for (Map<String, String> rowData : data) {
                    Row row = sheet.createRow(rowNum++);
                    col = 0;
                    for (String val : rowData.values())
                        row.createCell(col++).setCellValue(val);
                }
            }

            ByteArrayOutputStream out = new ByteArrayOutputStream();
            wb.write(out);
            return out.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
}