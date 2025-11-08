import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../apiService/userService';

@Component({
  selector: 'app-manage-bookings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-bookings.component.html',
  styleUrls: ['./manage-bookings.component.css']
})
export class ManageBookingsComponent implements OnInit {
  allBookings: any[] = [];
  filteredBookings: any[] = [];
  loading: boolean = false;
  searchTerm: string = '';
  selectedStatus: string = 'all';

  // Dummy data for the cards (just one card)
  
  guests: any = null;

  selectedGuestCount: any = ""
   

  constructor(
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit() {
     const storedGuestSelection = sessionStorage.getItem('guestSelection');
    if (storedGuestSelection) {
      this.guests = JSON.parse(storedGuestSelection);
        
        
      console.log("Guest selection found in payment component:", this.guests.adults);
    }
    

    this.userService.getAllBookings().subscribe({
        next: (response: any) => {
            console.log('All bookings loaded:', response);
            this.allBookings = response.bookings || response || [];
            this.filteredBookings = [...this.allBookings];
            
            console.log("Filtered bookings:", this.filteredBookings[0].guests[0].guestDetails.adults);
            console.log(this.filteredBookings);
            this.loading = false;
          },
        error: (error: any) => {
            console.error('Error loading all bookings:', error);
            this.allBookings = [];
            this.filteredBookings = [];
            this.loading = false;
          }
    })
    this.loadAllBookings();
  }

  loadAllBookings() {
    this.loading = true;
   
    this.userService.getAllBookings().subscribe({
      next: (response: any) => {
        console.log('All bookings loaded:', response);
        this.allBookings = response.bookings || response || [];
        this.filteredBookings = [...this.allBookings];
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading all bookings:', error);
        this.allBookings = [];
        this.filteredBookings = [];
        this.loading = false;
      }
    });
  }

  filterBookings() {
    this.filteredBookings = this.allBookings.filter(booking => {
      const matchesSearch = !this.searchTerm || 
        booking.hotelId?.hotelName?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        booking.userId?.name?.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesStatus = this.selectedStatus === 'all' || 
        booking.status === this.selectedStatus;
      
      return matchesSearch && matchesStatus;
    });
  }

  onSearchChange() {
    this.filterBookings();
  }

  onStatusChange() {
    this.filterBookings();
  }

  updateBookingStatus(booking: any, newStatus: string) {
    if (confirm(`Are you sure you want to ${newStatus} this booking?`)) {
      // Call API to update booking status
    //   this.userService.updateBookingStatus(booking._id, newStatus).subscribe({
    //     next: (response: any) => {
    //       console.log('Booking status updated:', response);
    //       booking.status = newStatus;
    //       alert(`Booking ${newStatus} successfully!`);
    //     },
    //     error: (error: any) => {
    //       console.error('Error updating booking status:', error);
    //       alert('Failed to update booking status. Please try again.');
    //     }
    //   });
    }
  }

  viewBookingDetails(booking: any) {
    console.log('View booking details:', booking);
    // You can implement a modal or navigation to detailed view
  }

  goBack() {
    this.router.navigate(['/manager/dashboard']);
  }

  confirmBooking(booking: any) {


  this.userService.updateBookingStatus(booking._id, 'confirmed').subscribe({
    next: (response: any) => {
      console.log('Booking status updated:', response);
    },
    error: (error: any) => {
      console.error('Error updating booking status:', error);
    }
  });

    if (confirm(`Are you sure you want to confirm ${booking.bookingId}?`)) {
      booking.status = 'confirmed';
      alert(`${booking.bookingId} confirmed successfully!`);
      // Here you can add API call later
      // this.userService.updateBookingStatus(booking.id, 'confirmed').subscribe(...)
    }
  }

  cancelBooking(booking: any) {
    if (confirm(`Are you sure you want to cancel ${booking.bookingId}?`)) {
      booking.status = 'cancelled';
      alert(`${booking.bookingId} cancelled successfully!`);
 

      this.userService.updateBookingStatus(booking._id, 'cancelled').subscribe({
        next: (response: any) => {
          console.log('Booking status updated:', response);
        },
        error: (error: any) => {
          console.error('Error updating booking status:', error);
        }
      });
      // Here you can add API call later
      // this.userService.updateBookingStatus(booking.id, 'cancelled').subscribe(...)
    }
  }

  getStatusClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'confirmed': return 'badge bg-success';
      case 'pending': return 'badge bg-warning';
      case 'cancelled': return 'badge bg-danger';
      default: return 'badge bg-secondary';
    }
  }

  getBookingCountByStatus(status: string): number {
    return this.allBookings.filter(booking => 
      booking.status?.toLowerCase() === status.toLowerCase()
    ).length;
  }
}