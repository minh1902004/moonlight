package com.moonlight.mapper.customer;

import com.moonlight.dto.customer.CustomerGroupRequest;
import com.moonlight.dto.customer.CustomerGroupResponse;
import com.moonlight.entity.customer.CustomerGroup;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface CustomerGroupMapper extends GenericMapper<CustomerGroup, CustomerGroupRequest, CustomerGroupResponse> {
}
