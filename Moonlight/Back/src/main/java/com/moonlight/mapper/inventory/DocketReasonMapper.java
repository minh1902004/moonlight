package com.moonlight.mapper.inventory;

import com.moonlight.dto.inventory.DocketReasonRequest;
import com.moonlight.dto.inventory.DocketReasonResponse;
import com.moonlight.entity.inventory.DocketReason;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface DocketReasonMapper extends GenericMapper<DocketReason, DocketReasonRequest, DocketReasonResponse> {}
