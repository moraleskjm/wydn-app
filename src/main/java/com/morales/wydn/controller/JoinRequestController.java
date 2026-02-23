package com.morales.wydn.controller;

import com.morales.wydn.dto.CreateJoinRequest;
import com.morales.wydn.dto.JoinRequestDto;
import com.morales.wydn.model.JoinRequest.Status;
import com.morales.wydn.service.JoinRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/join-requests")
@RequiredArgsConstructor
public class JoinRequestController {

    private final JoinRequestService joinRequestService;

    @PostMapping
    public ResponseEntity<JoinRequestDto> createRequest(@RequestBody CreateJoinRequest request) {
        return ResponseEntity.ok(joinRequestService.createRequest(request));
    }

    @GetMapping("/event/{eventId}")
    public ResponseEntity<List<JoinRequestDto>> getRequestsForEvent(@PathVariable Long eventId) {
        return ResponseEntity.ok(joinRequestService.getRequestsForEvent(eventId));
    }

    @GetMapping("/user/{requesterId}")
    public ResponseEntity<List<JoinRequestDto>> getRequestsByUser(@PathVariable Long requesterId) {
        return ResponseEntity.ok(joinRequestService.getRequestsByUser(requesterId));
    }

    @PatchMapping("/{requestId}/status")
    public ResponseEntity<JoinRequestDto> updateStatus(
            @PathVariable Long requestId,
            @RequestParam Status status) {
        return ResponseEntity.ok(joinRequestService.updateStatus(requestId, status));
    }
}