package com.moonlight.service.statistic;

import com.moonlight.dto.statistic.RevenueStatisticGroup;
import com.moonlight.dto.statistic.RevenueStatisticResource;
import com.moonlight.dto.statistic.StatisticResource;
import com.moonlight.dto.statistic.StatisticResponse;
import com.moonlight.repository.authentication.UserProjectionRepository;
import com.moonlight.repository.customer.CustomerRepository;
import com.moonlight.repository.order.OrderProjectionRepository;
import com.moonlight.repository.order.OrderRepository;
import com.moonlight.repository.product.BrandRepository;
import com.moonlight.repository.product.ProductRepository;
import com.moonlight.repository.product.SupplierRepository;
import com.moonlight.repository.promotion.PromotionRepository;
import com.moonlight.repository.review.ReviewProjectionRepository;
import com.moonlight.repository.review.ReviewRepository;
import com.moonlight.repository.waybill.WaybillProjectionRepository;
import com.moonlight.repository.waybill.WaybillRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
@AllArgsConstructor
public class StatisticServiceImpl implements StatisticService {

    private CustomerRepository customerRepository;
    private ProductRepository productRepository;
    private OrderRepository orderRepository;
    private WaybillRepository waybillRepository;
    private PromotionRepository promotionRepository;
    private SupplierRepository supplierRepository;
    private BrandRepository brandRepository;
    private ReviewRepository reviewRepository;
    private UserProjectionRepository userProjectionRepository;
    private OrderProjectionRepository orderProjectionRepository;
    private WaybillProjectionRepository waybillProjectionRepository;
    private ReviewProjectionRepository reviewProjectionRepository;

    @Override
    public StatisticResponse getStatistic() {
        StatisticResponse statisticResponse = new StatisticResponse();

        // TODO: Nên dùng tên hàm `count` hợp lý hơn, như `countAll()`
        int totalCustomer = customerRepository.countByCustomerId();
        int totalProduct = productRepository.countByProductId();
        int totalOrder = orderRepository.countByOrderId();
        int totalWaybill = waybillRepository.countByWaybillId();
        int totalReview = reviewRepository.countByReviewId();
        int totalActivePromotion = promotionRepository.countByPromotionId();
        int totalSupplier = supplierRepository.countBySupplierId();
        int totalBrand = brandRepository.countByBrandId();


        // Các thống kê theo ngày
        List<StatisticResource> statisticRegistration = userProjectionRepository.getUserCountByCreateDate();
        List<StatisticResource> statisticOrder = orderProjectionRepository.getOrderCountByCreateDate();
        List<StatisticResource> statisticReview = reviewProjectionRepository.getReviewCountByCreateDate();
        List<StatisticResource> statisticWaybill = waybillProjectionRepository.getWaybillCountByCreateDate();

        // Lấy doanh thu theo tháng, quý, năm(navy thêm vào)
        BigDecimal totalPayment = orderRepository.getTotalPaidOrders();
        int currentYear = java.time.Year.now().getValue();  // Lấy năm hiện tại
        List<RevenueStatisticResource> revenueByMonth = orderRepository.getMonthlyRevenue(currentYear);
        List<RevenueStatisticResource> revenueByDaily = orderRepository.getDailyRevenueInLatestMonth(currentYear);
        List<RevenueStatisticResource> revenueByYear = orderRepository.getYearlyRevenue();
//        statisticResponse.setRevenueByDaily(orderRepository.getDailyRevenueInLatestMonth(currentYear));

        statisticResponse.setTotalCustomer(totalCustomer);
        statisticResponse.setTotalProduct(totalProduct);
        statisticResponse.setTotalOrder(totalOrder);
        statisticResponse.setTotalWaybill(totalWaybill);
        statisticResponse.setTotalReview(totalReview);
        statisticResponse.setTotalActivePromotion(totalActivePromotion);
        statisticResponse.setTotalSupplier(totalSupplier);
        statisticResponse.setTotalBrand(totalBrand);
        statisticResponse.setStatisticRegistration(statisticRegistration);
        statisticResponse.setStatisticOrder(statisticOrder);
        statisticResponse.setStatisticReview(statisticReview);
        statisticResponse.setStatisticWaybill(statisticWaybill);

        //navy thêm
        statisticResponse.setTotalPayment(totalPayment);

//        RevenueStatisticGroup revenueGroup = new RevenueStatisticGroup();
//        revenueGroup.setByDay(revenueByDaily);
//        revenueGroup.setByMonth(revenueByMonth);
//        revenueGroup.setByYear(revenueByYear);
//
//        statisticResponse.setRevenue(revenueGroup);

        statisticResponse.setRevenueByMonth(revenueByMonth);
        statisticResponse.setRevenueByDaily(revenueByDaily);
        statisticResponse.setRevenueByYear(revenueByYear);

        return statisticResponse;
    }

//    @Override

}
