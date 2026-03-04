package com.moonlight.service.inventory;

import com.moonlight.dto.inventory.PurchaseOrderVariantRequest;
import com.moonlight.dto.inventory.PurchaseOrderVariantResponse;
import com.moonlight.entity.inventory.PurchaseOrderVariantKey;
import com.moonlight.service.CrudService;

public interface PurchaseOrderVariantService extends CrudService<PurchaseOrderVariantKey, PurchaseOrderVariantRequest,
        PurchaseOrderVariantResponse> {}
