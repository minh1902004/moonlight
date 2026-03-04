package com.moonlight.dto.statistic;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RevenueStatisticResource {
    private String label;
    private BigDecimal total;      // Tổng doanh thu
}
