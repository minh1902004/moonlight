package com.moonlight.service.waybill;

import com.moonlight.dto.waybill.GhnCallbackOrderRequest;
import com.moonlight.dto.waybill.WaybillRequest;
import com.moonlight.dto.waybill.WaybillResponse;
import com.moonlight.service.CrudService;

public interface WaybillService extends CrudService<Long, WaybillRequest, WaybillResponse> {

    void callbackStatusWaybillFromGHN(GhnCallbackOrderRequest ghnCallbackOrderRequest);

}
