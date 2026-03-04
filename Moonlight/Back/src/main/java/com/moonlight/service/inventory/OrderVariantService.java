package com.moonlight.service.inventory;

import com.moonlight.dto.order.OrderVariantRequest;
import com.moonlight.dto.order.OrderVariantResponse;
import com.moonlight.entity.order.OrderVariantKey;
import com.moonlight.service.CrudService;

public interface OrderVariantService extends CrudService<OrderVariantKey, OrderVariantRequest, OrderVariantResponse> {}
