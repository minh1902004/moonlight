package com.moonlight.service.inventory;

import com.moonlight.dto.inventory.CountVariantRequest;
import com.moonlight.dto.inventory.CountVariantResponse;
import com.moonlight.entity.inventory.CountVariantKey;
import com.moonlight.service.CrudService;

public interface CountVariantService extends CrudService<CountVariantKey, CountVariantRequest, CountVariantResponse> {}
