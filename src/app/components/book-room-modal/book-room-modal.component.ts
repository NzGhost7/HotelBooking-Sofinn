import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Room } from '../../services/room.service';

@Component({
  selector: 'app-book-room-modal',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './book-room-modal.component.html',
  styleUrl: './book-room-modal.component.css'
})
export class BookRoomModalComponent {

  @Input() selectedRoom: Room | null = null;

  bookForm = new FormGroup({
    guestName: new FormControl('', Validators.required),
    checkin: new FormControl('', Validators.required),
    checkout: new FormControl('', Validators.required),
  });

}
