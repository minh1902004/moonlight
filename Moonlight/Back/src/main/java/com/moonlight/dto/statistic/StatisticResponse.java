package com.moonlight.dto.statistic;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class StatisticResponse {
    private Integer totalCustomer;
    private Integer totalProduct;
    private Integer totalOrder;
    private Integer totalWaybill;
    private Integer totalReview;
    private Integer totalActivePromotion;
    private Integer totalSupplier;
    private Integer totalBrand;
    private List<StatisticResource> statisticRegistration;
    private List<StatisticResource> statisticOrder;
    private List<StatisticResource> statisticReview;
    private List<StatisticResource> statisticWaybill;
    //navy thêm
    private BigDecimal totalPayment;
    private RevenueStatisticGroup revenue;
    private List<RevenueStatisticResource> revenueByMonth;
    private List<RevenueStatisticResource> revenueByDaily;
    private List<RevenueStatisticResource> revenueByYear;

}
