package com.moonlight.service.chat;

import com.moonlight.dto.chat.MessageRequest;
import com.moonlight.dto.chat.MessageResponse;
import com.moonlight.service.CrudService;

public interface MessageService extends CrudService<Long, MessageRequest, MessageResponse> {}
