package com.moonlight.mapper.product;

import com.moonlight.dto.product.TagRequest;
import com.moonlight.dto.product.TagResponse;
import com.moonlight.entity.product.Tag;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface TagMapper extends GenericMapper<Tag, TagRequest, TagResponse> {
}
