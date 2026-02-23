package com.morales.wydn.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateJoinRequest {
    private Long eventId;
    private Long requesterId;
}