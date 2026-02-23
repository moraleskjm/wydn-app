package com.morales.wydn.service;

import com.morales.wydn.dto.CreateJoinRequest;
import com.morales.wydn.dto.JoinRequestDto;
import com.morales.wydn.model.Event;
import com.morales.wydn.model.JoinRequest;
import com.morales.wydn.model.JoinRequest.Status;
import com.morales.wydn.model.User;
import com.morales.wydn.repository.EventRepo;
import com.morales.wydn.repository.JoinRequestRepo;
import com.morales.wydn.repository.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class JoinRequestService {

    private final JoinRequestRepo joinRequestRepo;
    private final EventRepo eventRepo;
    private final UserRepo userRepo;

    public JoinRequestDto createRequest(CreateJoinRequest request) {
        if (joinRequestRepo.existsByEventIdAndRequesterId(request.getEventId(), request.getRequesterId())) {
            throw new RuntimeException("You already requested to join this event");
        }

        Event event = eventRepo.findById(request.getEventId())
                .orElseThrow(() -> new RuntimeException("Event not found"));

        User requester = userRepo.findById(request.getRequesterId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        JoinRequest joinRequest = JoinRequest.builder()
                .event(event)
                .requester(requester)
                .status(Status.PENDING)
                .build();

        JoinRequest saved = joinRequestRepo.save(joinRequest);
        return toDTO(saved);
    }

    public List<JoinRequestDto> getRequestsForEvent(Long eventId) {
        return joinRequestRepo.findByEventId(eventId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<JoinRequestDto> getRequestsByUser(Long requesterId) {
        return joinRequestRepo.findByRequesterId(requesterId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public JoinRequestDto updateStatus(Long requestId, Status status) {
        JoinRequest joinRequest = joinRequestRepo.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        joinRequest.setStatus(status);
        JoinRequest saved = joinRequestRepo.save(joinRequest);
        return toDTO(saved);
    }

    private JoinRequestDto toDTO(JoinRequest jr) {
        return JoinRequestDto.builder()
                .id(jr.getId())
                .eventId(jr.getEvent().getId())
                .eventTitle(jr.getEvent().getTitle())
                .requesterUsername(jr.getRequester().getUsername())
                .status(jr.getStatus())
                .createdAt(jr.getCreatedAt())
                .build();
    }
}