package com.moonlight.mapper.order;

import com.moonlight.dto.order.OrderCancellationReasonRequest;
import com.moonlight.dto.order.OrderCancellationReasonResponse;
import com.moonlight.entity.order.OrderCancellationReason;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface OrderCancellationReasonMapper extends GenericMapper<OrderCancellationReason, OrderCancellationReasonRequest,
        OrderCancellationReasonResponse> {}
