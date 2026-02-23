package com.morales.wydn.repository;

import com.morales.wydn.model.JoinRequest;
import com.morales.wydn.model.JoinRequest.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JoinRequestRepo extends JpaRepository<JoinRequest, Long> {
    List<JoinRequest> findByEventId(Long eventId);
    List<JoinRequest> findByRequesterId(Long requesterId);
    List<JoinRequest> findByEventIdAndStatus(Long eventId, Status status);
    boolean existsByEventIdAndRequesterId(Long eventId, Long requesterId);
}