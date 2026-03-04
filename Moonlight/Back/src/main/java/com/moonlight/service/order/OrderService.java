package com.moonlight.service.order;

import com.moonlight.dto.client.ClientConfirmedOrderResponse;
import com.moonlight.dto.client.ClientSimpleOrderRequest;

public interface OrderService {

    void cancelOrder(String code);

    ClientConfirmedOrderResponse createClientOrder(ClientSimpleOrderRequest request);

    void captureTransactionPaypal(String paypalOrderId, String payerId);

}
