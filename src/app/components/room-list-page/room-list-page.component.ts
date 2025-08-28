import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Room, RoomService } from '../../services/room.service';
import { RoomCardComponent } from '../room-card/room-card.component';

@Component({
  selector: 'app-room-list-page',
  imports: [CommonModule, RoomCardComponent],
  templateUrl: './room-list-page.component.html',
  styleUrl: './room-list-page.component.css'
})
export class RoomListPageComponent implements OnInit {
   rooms: Room[] = [];
  selectedRoom: Room | null = null;

   constructor(private roomService: RoomService) {}

  ngOnInit() {
    this.roomService.getRooms().subscribe(data => this.rooms = data);
  }

   openBooking(room: Room) {
    this.selectedRoom = room;
    const modal = document.querySelector('#bookingModal') as any;
    if (modal) {
      new (window as any).bootstrap.Modal(modal).show();
    }
  }

}
