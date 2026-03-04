package com.moonlight.mapper.employee;

import com.moonlight.dto.employee.DepartmentRequest;
import com.moonlight.dto.employee.DepartmentResponse;
import com.moonlight.entity.employee.Department;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface DepartmentMapper extends GenericMapper<Department, DepartmentRequest, DepartmentResponse> {
}
