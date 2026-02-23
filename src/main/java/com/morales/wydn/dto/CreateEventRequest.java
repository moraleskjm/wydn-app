package com.morales.wydn.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateEventRequest {
    private Long hostId;
    private String title;
    private String description;
    private String location;
    private LocalDateTime dateTime;
    private Integer maxAttendees;
    private Boolean isPublic;
}
