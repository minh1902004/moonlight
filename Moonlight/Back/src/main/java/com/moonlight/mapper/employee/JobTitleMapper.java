package com.moonlight.mapper.employee;

import com.moonlight.dto.employee.JobTitleRequest;
import com.moonlight.dto.employee.JobTitleResponse;
import com.moonlight.entity.employee.JobTitle;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface JobTitleMapper extends GenericMapper<JobTitle, JobTitleRequest, JobTitleResponse> {
}
