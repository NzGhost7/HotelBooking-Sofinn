import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Room } from '../../services/room.service';

@Component({
  selector: 'app-room-card',
  imports: [],
  templateUrl: './room-card.component.html',
  styleUrl: './room-card.component.css'
})
export class RoomCardComponent {
  @Input() room!: Room;
  @Output() onBook = new EventEmitter<Room>();
}
