
package com.KhelnaJam.service;

import com.KhelnaJam.dto.UpdateProfileRequest;
import com.KhelnaJam.dto.UserProfileResponse;
import com.KhelnaJam.entity.Role;
import com.KhelnaJam.entity.User;
import com.KhelnaJam.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    // Get logged-in user's profile
    @Transactional(readOnly = true)
    public UserProfileResponse getMyProfile(User user) {

        // ADMIN is always considered verified.
        // OWNER and PLAYER use their database verification status.
        boolean verifiedStatus =
                user.getRole() == Role.ADMIN || user.isVerified();

        return UserProfileResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .emailVerified(user.isEmailVerified())
                .phone(user.getPhone() != null ? user.getPhone() : "")
                .avatarUrl(user.getAvatarUrl() != null ? user.getAvatarUrl() : "")
                .role(user.getRole().name())
                .verified(verifiedStatus)
                .build();
    }

    // Update logged-in user's profile
    @Transactional
    public UserProfileResponse updateMyProfile(
            User user,
            UpdateProfileRequest request) {

        user.setName(request.getName().trim());

        user.setPhone(
                request.getPhone() != null
                        ? request.getPhone().trim()
                        : ""
        );

        if (request.getAvatarUrl() != null) {
            user.setAvatarUrl(request.getAvatarUrl().trim());
        }

        userRepository.save(user);

        // Return updated profile
        return getMyProfile(user);
    }
}
