package com.moonlight.mapper.product;

import com.moonlight.dto.product.GuaranteeRequest;
import com.moonlight.dto.product.GuaranteeResponse;
import com.moonlight.entity.product.Guarantee;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface GuaranteeMapper extends GenericMapper<Guarantee, GuaranteeRequest, GuaranteeResponse> {
}
