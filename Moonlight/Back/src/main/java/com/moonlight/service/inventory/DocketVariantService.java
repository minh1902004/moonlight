package com.moonlight.service.inventory;

import com.moonlight.dto.inventory.DocketVariantRequest;
import com.moonlight.dto.inventory.DocketVariantResponse;
import com.moonlight.entity.inventory.DocketVariantKey;
import com.moonlight.service.CrudService;

public interface DocketVariantService extends CrudService<DocketVariantKey, DocketVariantRequest, DocketVariantResponse> {}
