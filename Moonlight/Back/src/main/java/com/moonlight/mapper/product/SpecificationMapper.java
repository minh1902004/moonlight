package com.moonlight.mapper.product;

import com.moonlight.dto.product.SpecificationRequest;
import com.moonlight.dto.product.SpecificationResponse;
import com.moonlight.entity.product.Specification;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface SpecificationMapper extends GenericMapper<Specification, SpecificationRequest, SpecificationResponse> {
}
