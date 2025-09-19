package com.tasktracker.auth_service.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tasktracker.auth_service.entity.AppUser;


public interface UserRepository extends JpaRepository<AppUser, Long> {
	    Optional<AppUser> findByUsername(String username);
	}



