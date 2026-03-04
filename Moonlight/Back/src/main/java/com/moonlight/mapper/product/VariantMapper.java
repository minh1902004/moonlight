package com.moonlight.mapper.product;

import com.moonlight.dto.product.VariantRequest;
import com.moonlight.dto.product.VariantResponse;
import com.moonlight.entity.product.Variant;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface VariantMapper extends GenericMapper<Variant, VariantRequest, VariantResponse> {
}
