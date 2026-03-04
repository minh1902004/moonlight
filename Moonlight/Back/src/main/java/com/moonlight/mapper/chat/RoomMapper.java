package com.moonlight.mapper.chat;

import com.moonlight.dto.chat.RoomRequest;
import com.moonlight.dto.chat.RoomResponse;
import com.moonlight.entity.chat.Room;
import com.moonlight.mapper.GenericMapper;
import com.moonlight.utils.MapperUtils;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE, uses = MapperUtils.class)
public interface RoomMapper extends GenericMapper<Room, RoomRequest, RoomResponse> {

    @Override
    @Mapping(source = "userId", target = "user")
    Room requestToEntity(RoomRequest request);

}
