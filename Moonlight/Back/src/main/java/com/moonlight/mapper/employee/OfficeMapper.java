package com.moonlight.mapper.employee;

import com.moonlight.dto.employee.OfficeRequest;
import com.moonlight.dto.employee.OfficeResponse;
import com.moonlight.entity.employee.Office;
import com.moonlight.mapper.GenericMapper;
import com.moonlight.mapper.address.AddressMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE, uses = AddressMapper.class)
public interface OfficeMapper extends GenericMapper<Office, OfficeRequest, OfficeResponse> {
}
