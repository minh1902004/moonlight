package com.moonlight.mapper.address;

import com.moonlight.dto.address.ProvinceRequest;
import com.moonlight.dto.address.ProvinceResponse;
import com.moonlight.entity.address.Province;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ProvinceMapper extends GenericMapper<Province, ProvinceRequest, ProvinceResponse> {
}
