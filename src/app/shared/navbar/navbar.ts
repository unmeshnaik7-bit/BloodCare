import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule } from '@angular/router';
import { CurrentUser } from '../../services/current-user';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
  imports: [CommonModule , RouterModule
    ,RouterLink , RouterLinkActive
  ]
})
export class Navbar implements OnInit {

  donorName: string = '';
  bloodGroup: string = '';
  profileImageUrl = '';

  
  // State variables for routing integration and responsive behavior
  isLoggedIn: boolean = true; // Simulating authenticated session state
  isSidebarOpen: boolean = false;

  constructor(
    private currentUserService: CurrentUser, 
    private router: Router
  ) { }

  ngOnInit(): void {
    this.currentUserService.currentUser$.subscribe(user => {
      if (!user) {
        return;
      }
        this.donorName = user.name || '';
        this.bloodGroup = user.bloodGroup || '';
        this.profileImageUrl = user.profileImage
          ? `http://localhost:8080/uploads/profile/${user.profileImage}`
          : 'https://cdn-icons-png.flaticon.com/512/149/149071.png';
      
    });
  }

  // Toggles the mobile responsive slider drawer
  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
    this.manageBodyScroll();
  }

  closeSidebar(): void {
    this.isSidebarOpen = false;
    this.manageBodyScroll();
  }

  // Handle Session Simulation Controls
  logout(): void {
    this.currentUserService.clearCurrentUser();
    localStorage.removeItem('name');
    localStorage.removeItem('bloodGroup');
    localStorage.removeItem('donorId');
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
    console.log('User signed out successfully.');
    // Insert actual App Auth / State Routing logic here (e.g., this authService.logout())
  }

  logoutMobile(): void {
    this.closeSidebar();
    this.logout();
  }

  // Defensive layout helper to stop main content jumping/scrolling behind overlay menu
  private manageBodyScroll(): void {
    if (this.isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }



}





