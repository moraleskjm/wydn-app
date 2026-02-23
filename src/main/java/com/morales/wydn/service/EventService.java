package com.morales.wydn.service;

import com.morales.wydn.dto.CreateEventRequest;
import com.morales.wydn.dto.EventDto;
import com.morales.wydn.model.Event;
import com.morales.wydn.model.User;
import com.morales.wydn.repository.EventRepo;
import com.morales.wydn.repository.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EventService {

    private final EventRepo eventRepo;
    private final UserRepo userRepo;

    public EventDto createEvent(CreateEventRequest request) {
        User host = userRepo.findById(request.getHostId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Event event = Event.builder()
                .host(host)
                .title(request.getTitle())
                .description(request.getDescription())
                .location(request.getLocation())
                .dateTime(request.getDateTime())
                .maxAttendees(request.getMaxAttendees())
                .isPublic(request.getIsPublic())
                .build();

        Event saved = eventRepo.save(event);
        return toDTO(saved);
    }

    public List<EventDto> getPublicEvents() {
        return eventRepo.findByIsPublicTrue()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<EventDto> getEventsByHost(Long hostId) {
        return eventRepo.findByHostId(hostId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public EventDto getEventById(Long id) {
        Event event = eventRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found"));
        return toDTO(event);
    }

    private EventDto toDTO(Event event) {
        return EventDto.builder()
                .id(event.getId())
                .hostUsername(event.getHost().getUsername())
                .title(event.getTitle())
                .description(event.getDescription())
                .location(event.getLocation())
                .dateTime(event.getDateTime())
                .maxAttendees(event.getMaxAttendees())
                .isPublic(event.getIsPublic())
                .createdAt(event.getCreatedAt())
                .build();
    }
}