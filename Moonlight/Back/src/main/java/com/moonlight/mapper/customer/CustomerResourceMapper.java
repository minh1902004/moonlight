package com.moonlight.mapper.customer;

import com.moonlight.dto.customer.CustomerResourceRequest;
import com.moonlight.dto.customer.CustomerResourceResponse;
import com.moonlight.entity.customer.CustomerResource;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface CustomerResourceMapper extends GenericMapper<CustomerResource, CustomerResourceRequest, CustomerResourceResponse> {
}
