package com.moonlight.mapper.product;

import com.moonlight.dto.product.PropertyRequest;
import com.moonlight.dto.product.PropertyResponse;
import com.moonlight.entity.product.Property;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface PropertyMapper extends GenericMapper<Property, PropertyRequest, PropertyResponse> {
}
