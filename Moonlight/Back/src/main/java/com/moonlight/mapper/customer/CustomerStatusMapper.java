package com.moonlight.mapper.customer;

import com.moonlight.dto.customer.CustomerStatusRequest;
import com.moonlight.dto.customer.CustomerStatusResponse;
import com.moonlight.entity.customer.CustomerStatus;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface CustomerStatusMapper extends GenericMapper<CustomerStatus, CustomerStatusRequest, CustomerStatusResponse> {
}
