package com.moonlight.mapper.authentication;

import com.moonlight.dto.authentication.RoleRequest;
import com.moonlight.dto.authentication.RoleResponse;
import com.moonlight.entity.authentication.Role;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface RoleMapper extends GenericMapper<Role, RoleRequest, RoleResponse> {
}
