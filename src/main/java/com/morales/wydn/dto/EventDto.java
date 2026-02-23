package com.morales.wydn.dto;

import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EventDto {

    private Long id;
    private String hostUsername;
    private String title;
    private String description;
    private String location;
    private LocalDateTime dateTime;
    private Integer maxAttendees;
    private Boolean isPublic;
    private LocalDateTime createdAt;
}
