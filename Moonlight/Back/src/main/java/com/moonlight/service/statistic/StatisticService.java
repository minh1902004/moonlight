package com.moonlight.service.statistic;
import com.moonlight.dto.statistic.RevenueStatisticResource;
import com.moonlight.dto.statistic.StatisticResponse;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface StatisticService {

    StatisticResponse getStatistic();

}
