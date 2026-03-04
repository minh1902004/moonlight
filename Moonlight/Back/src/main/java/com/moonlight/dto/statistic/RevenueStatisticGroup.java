package com.moonlight.dto.statistic;

import lombok.Data;
import java.util.List;

@Data
public class RevenueStatisticGroup {
    private List<RevenueStatisticResource> byDay;
    private List<RevenueStatisticResource> byMonth;
    private List<RevenueStatisticResource> byYear;
}
