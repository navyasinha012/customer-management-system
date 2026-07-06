package com.example.lab4.report;

import java.util.*;

public class HtmlGenerator {

    public static byte[] generate(List<Map<String, String>> data) {

        StringBuilder html = new StringBuilder("<html><body><table border='1'>");

        if (!data.isEmpty()) {
            html.append("<tr>");
            for (String key : data.get(0).keySet())
                html.append("<th>").append(key).append("</th>");
            html.append("</tr>");

            for (Map<String, String> row : data) {
                html.append("<tr>");
                for (String val : row.values())
                    html.append("<td>").append(val).append("</td>");
                html.append("</tr>");
            }
        }

        html.append("</table></body></html>");
        return html.toString().getBytes();
    }
}