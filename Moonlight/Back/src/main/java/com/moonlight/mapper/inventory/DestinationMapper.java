package com.moonlight.mapper.inventory;

import com.moonlight.dto.inventory.DestinationRequest;
import com.moonlight.dto.inventory.DestinationResponse;
import com.moonlight.entity.inventory.Destination;
import com.moonlight.mapper.GenericMapper;
import com.moonlight.mapper.address.AddressMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE, uses = AddressMapper.class)
public interface DestinationMapper extends GenericMapper<Destination, DestinationRequest, DestinationResponse> {}
