package com.moonlight.repository.order;

import com.moonlight.dto.statistic.RevenueStatisticResource;
import com.moonlight.entity.order.Order;
import io.github.perplexhub.rsql.RSQLJPASupport;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long>, JpaSpecificationExecutor<Order> {

    default Page<Order> findAllByUsername(String username, String sort, String filter, Pageable pageable) {
        Specification<Order> sortable = RSQLJPASupport.toSort(sort);
        Specification<Order> filterable = RSQLJPASupport.toSpecification(filter);
        Specification<Order> usernameSpec = RSQLJPASupport.toSpecification("user.username==" + username);
        return findAll(sortable.and(filterable).and(usernameSpec), pageable);
    }

    Optional<Order> findByCode(String code);

    Optional<Order> findByPaypalOrderId(String paypalOrderId);

    @Query("SELECT COUNT(o.id) FROM Order o")
    int countByOrderId();

    @Query("SELECT SUM(o.totalPay) FROM Order o WHERE o.paymentStatus = 2")
    BigDecimal getTotalPaidOrders();
    @Query("SELECT new com.moonlight.dto.statistic.RevenueStatisticResource(" +
            "CONCAT('Tháng ', MONTH(o.createdAt)), " +
            "SUM(o.totalPay)) " +
            "FROM Order o " +
            "WHERE o.paymentStatus = 2 AND YEAR(o.createdAt) = :year " +
            "GROUP BY MONTH(o.createdAt) " +
            "ORDER BY MONTH(o.createdAt)")
    List<RevenueStatisticResource> getMonthlyRevenue(@Param("year") int year);

    @Query("SELECT new com.moonlight.dto.statistic.RevenueStatisticResource(" +
            "FUNCTION('DATE_FORMAT', o.createdAt, '%d-%m-%Y'), " +
            "SUM(o.totalPay)) " +
            "FROM Order o " +
            "WHERE o.paymentStatus = 2 " +
            "GROUP BY FUNCTION('DATE_FORMAT', o.createdAt, '%d-%m-%Y') " +
            "ORDER BY FUNCTION('DATE_FORMAT', o.createdAt, '%d-%m-%Y')")
    List<RevenueStatisticResource> getDailyRevenue();

    @Query("SELECT new com.moonlight.dto.statistic.RevenueStatisticResource(" +
            "CAST(YEAR(o.createdAt) AS string), " +
            "SUM(o.totalPay)) " +
            "FROM Order o " +
            "WHERE o.paymentStatus = 2 " +
            "GROUP BY YEAR(o.createdAt) " +
            "ORDER BY YEAR(o.createdAt)")
    List<RevenueStatisticResource> getYearlyRevenue();

    @Query("SELECT new com.moonlight.dto.statistic.RevenueStatisticResource(" +
            "FUNCTION('DATE_FORMAT', o.createdAt, '%d-%m-%Y'), " +
            "SUM(o.totalPay)) " +
            "FROM Order o " +
            "WHERE o.paymentStatus = 2 AND o.createdAt >= CURRENT_DATE - 6 " +
            "GROUP BY FUNCTION('DATE_FORMAT', o.createdAt, '%d-%m-%Y') " +
            "ORDER BY FUNCTION('DATE_FORMAT', o.createdAt, '%d-%m-%Y')")
    List<RevenueStatisticResource> getRevenueLast7Days();
    @Query("SELECT new com.moonlight.dto.statistic.RevenueStatisticResource(" +
            "FUNCTION('DATE_FORMAT', o.createdAt, '%d-%m-%Y'), " +
            "SUM(o.totalPay)) " +
            "FROM Order o " +
            "WHERE o.paymentStatus = 2 AND YEAR(o.createdAt) = :year " +
            "AND MONTH(o.createdAt) = (" +
            "SELECT MAX(MONTH(o2.createdAt)) FROM Order o2 " +
            "WHERE o2.paymentStatus = 2 AND YEAR(o2.createdAt) = :year) " +
            "GROUP BY FUNCTION('DATE_FORMAT', o.createdAt, '%d-%m-%Y') " +
            "ORDER BY o.createdAt")
    List<RevenueStatisticResource> getDailyRevenueInLatestMonth(@Param("year") int year);





}
