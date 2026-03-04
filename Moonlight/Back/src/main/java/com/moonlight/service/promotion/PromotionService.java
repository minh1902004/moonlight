package com.moonlight.service.promotion;

import com.moonlight.dto.promotion.PromotionRequest;
import com.moonlight.dto.promotion.PromotionResponse;
import com.moonlight.service.CrudService;

import java.time.Instant;

public interface PromotionService extends CrudService<Long, PromotionRequest, PromotionResponse> {

    boolean checkCanCreatePromotionForProduct(Long productId, Instant startDate, Instant endDate);

}
