package com.moonlight.service.inventory;

import com.moonlight.dto.inventory.DocketRequest;
import com.moonlight.dto.inventory.DocketResponse;
import com.moonlight.service.CrudService;

public interface DocketService extends CrudService<Long, DocketRequest, DocketResponse> {}
