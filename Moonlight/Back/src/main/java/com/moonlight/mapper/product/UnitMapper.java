package com.moonlight.mapper.product;

import com.moonlight.dto.product.UnitRequest;
import com.moonlight.dto.product.UnitResponse;
import com.moonlight.entity.product.Unit;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface UnitMapper extends GenericMapper<Unit, UnitRequest, UnitResponse> {
}
