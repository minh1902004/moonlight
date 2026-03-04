package com.moonlight.mapper.product;

import com.moonlight.dto.product.SupplierRequest;
import com.moonlight.dto.product.SupplierResponse;
import com.moonlight.entity.product.Supplier;
import com.moonlight.mapper.GenericMapper;
import com.moonlight.mapper.address.AddressMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE, uses = AddressMapper.class)
public interface SupplierMapper extends GenericMapper<Supplier, SupplierRequest, SupplierResponse> {
}
