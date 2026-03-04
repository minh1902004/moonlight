package com.moonlight.service.auth;

import com.moonlight.dto.authentication.RegistrationRequest;
import com.moonlight.dto.authentication.ResetPasswordRequest;
import com.moonlight.dto.authentication.UserRequest;

public interface VerificationService {

    Long generateTokenVerify(UserRequest userRequest);

    void resendRegistrationToken(Long userId);

    void confirmRegistration(RegistrationRequest registration);

    void changeRegistrationEmail(Long userId, String emailUpdate);

    void forgetPassword(String email);

    void resetPassword(ResetPasswordRequest resetPasswordRequest);

}
