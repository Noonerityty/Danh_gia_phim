package com.movieapp.admin.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.movieapp.admin.dto.AdminUserResponse;
import com.movieapp.admin.dto.UpdateRoleRequest;
import com.movieapp.user.model.User;
import com.movieapp.user.repository.UserRepository;

@Service
public class AdminService {

    private final UserRepository userRepository;

    public AdminService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // get any user by id
    public AdminUserResponse getUserById(String id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        return AdminUserResponse.fromUser(user);
    }

    // get all users
    public List<AdminUserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(AdminUserResponse::fromUser)
                .toList();
    }

    // update user role
    public AdminUserResponse updateRole(String id, UpdateRoleRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if (!request.role().equals("USER") && !request.role().equals("ADMIN")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid role, must be USER or ADMIN");
        }

        user.setRole(request.role());
        userRepository.save(user);
        return AdminUserResponse.fromUser(user);
    }

    // disable user (soft delete)
    public void deactivateUser(String id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if (!user.getIsActive()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "User is already inactive");
        }

        user.setIsActive(false);
        userRepository.save(user);
    }

    // re-enable user
    public void reactivateUser(String id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if (user.getIsActive()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "User is already active");
        }

        user.setIsActive(true);
        userRepository.save(user);
    }
}
