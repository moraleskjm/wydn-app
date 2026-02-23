package com.morales.wydn.dto;

import com.morales.wydn.model.JoinRequest.Status;
import lombok.*;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JoinRequestDto {

    private Long id;
    private Long eventId;
    private String eventTitle;
    private String requesterUsername;
    private Status status;
    private LocalDateTime createdAt;
}