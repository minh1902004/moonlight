package com.moonlight.service.review;

import com.moonlight.dto.review.ReviewRequest;
import com.moonlight.dto.review.ReviewResponse;
import com.moonlight.service.CrudService;

public interface ReviewService extends CrudService<Long, ReviewRequest, ReviewResponse> {}
