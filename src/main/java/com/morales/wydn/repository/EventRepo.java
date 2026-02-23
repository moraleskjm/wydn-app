package com.morales.wydn.repository;

import com.morales.wydn.model.Event;
import com.morales.wydn.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EventRepo extends JpaRepository<Event, Long> {
    List<Event> findByHost(User host);
    List<Event> findByIsPublicTrue();
    List<Event> findByHostId(Long hostId);
}