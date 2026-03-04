package com.moonlight.mapper.employee;

import com.moonlight.dto.employee.JobTypeRequest;
import com.moonlight.dto.employee.JobTypeResponse;
import com.moonlight.entity.employee.JobType;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface JobTypeMapper extends GenericMapper<JobType, JobTypeRequest, JobTypeResponse> {
}
