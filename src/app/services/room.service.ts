import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Room {
  id: number;
  name: string;
  type: 'Single' | 'Double' | 'Suite';
  price: number;
  available: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class RoomService {
  private rooms: Room[] =[
  { id: 1, name: '101', type: 'Single', price: 100, available: true },
  { id: 2, name: '102', type: 'Double', price: 150, available: true },
  { id: 3, name: '103', type: 'Suite', price: 250, available: false },
  { id: 4, name: '201', type: 'Single', price: 120, available: true },
  { id: 5, name: '202', type: 'Double', price: 180, available: true },

  { id: 6, name: '203', type: 'Suite', price: 300, available: false },
  { id: 7, name: '204', type: 'Single', price: 110, available: true },
  { id: 8, name: '205', type: 'Double', price: 160, available: false },
  { id: 9, name: '206', type: 'Suite', price: 280, available: true },
  { id: 10, name: '207', type: 'Single', price: 130, available: true },
  { id: 11, name: '208', type: 'Double', price: 170, available: true },
  { id: 12, name: '301', type: 'Suite', price: 320, available: false },
  { id: 13, name: '302', type: 'Single', price: 115, available: true },
  { id: 14, name: '303', type: 'Double', price: 190, available: true },
  { id: 15, name: '304', type: 'Suite', price: 330, available: true },
  { id: 16, name: '305', type: 'Single', price: 125, available: false },
  { id: 17, name: '306', type: 'Double', price: 200, available: true },
  { id: 18, name: '307', type: 'Suite', price: 340, available: true },
  { id: 19, name: '308', type: 'Single', price: 135, available: false },
  { id: 20, name: '401', type: 'Double', price: 210, available: true },
  { id: 21, name: '402', type: 'Suite', price: 360, available: false },
  { id: 22, name: '403', type: 'Single', price: 140, available: true },
  { id: 23, name: '404', type: 'Double', price: 220, available: true },
  { id: 24, name: '405', type: 'Suite', price: 380, available: true },
  { id: 25, name: '406', type: 'Single', price: 150, available: false }
];


  getRooms(): Observable<Room[]> {
    return of(this.rooms);
  }

  bookRoom(id: number, guestName: string, checkIn: Date, checkOut: Date): void {
    const room = this.rooms.find((r) => r.id === id);
    if (room) {
      room.available = false;
      localStorage.setItem(
        `booking_${id}`,
        JSON.stringify({ guestName, checkIn, checkOut })
      );
    }
  }
}
