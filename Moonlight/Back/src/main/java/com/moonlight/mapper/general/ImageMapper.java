package com.moonlight.mapper.general;

import com.moonlight.dto.general.ImageRequest;
import com.moonlight.dto.general.ImageResponse;
import com.moonlight.entity.general.Image;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ImageMapper extends GenericMapper<Image, ImageRequest, ImageResponse> {}
