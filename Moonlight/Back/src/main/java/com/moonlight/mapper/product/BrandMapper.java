package com.moonlight.mapper.product;

import com.moonlight.dto.product.BrandRequest;
import com.moonlight.dto.product.BrandResponse;
import com.moonlight.entity.product.Brand;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface BrandMapper extends GenericMapper<Brand, BrandRequest, BrandResponse> {}
