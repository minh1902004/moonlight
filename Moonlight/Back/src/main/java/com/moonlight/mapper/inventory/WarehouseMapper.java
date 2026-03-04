package com.moonlight.mapper.inventory;

import com.moonlight.dto.inventory.WarehouseRequest;
import com.moonlight.dto.inventory.WarehouseResponse;
import com.moonlight.entity.inventory.Warehouse;
import com.moonlight.mapper.GenericMapper;
import com.moonlight.mapper.address.AddressMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE, uses = AddressMapper.class)
public interface WarehouseMapper extends GenericMapper<Warehouse, WarehouseRequest, WarehouseResponse> {}
