package com.moonlight.mapper.employee;

import com.moonlight.dto.employee.JobLevelRequest;
import com.moonlight.dto.employee.JobLevelResponse;
import com.moonlight.entity.employee.JobLevel;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface JobLevelMapper extends GenericMapper<JobLevel, JobLevelRequest, JobLevelResponse> {
}
