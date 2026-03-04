package com.moonlight.mapper.inventory;

import com.moonlight.dto.inventory.TransferRequest;
import com.moonlight.dto.inventory.TransferResponse;
import com.moonlight.entity.inventory.Transfer;
import com.moonlight.mapper.GenericMapper;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE, uses = DocketMapper.class)
public interface TransferMapper extends GenericMapper<Transfer, TransferRequest, TransferResponse> {}
