import { AfterViewInit, Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';
import { AdminSidebar } from '../admin-sidebar/admin-sidebar';
import { AdminNavbar } from '../admin-navbar/admin-navbar';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, AdminSidebar, AdminNavbar],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements AfterViewInit {
  @ViewChild('pieChartCanvas') pieChartCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('barChartCanvas') barChartCanvas!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit() {
    this.loadBarChart();
    this.loadPieChart();
  }

  loadBarChart() {
    new Chart(this.barChartCanvas.nativeElement, {
      type: 'bar',

      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],

        datasets: [
          {
            label: 'Blood Requests',

            data: [12, 18, 10, 25, 20, 30],

            backgroundColor: '#dc3545',

            borderRadius: 8,

            borderSkipped: false,
          },
        ],
      },

      options: {
        responsive: true,

        maintainAspectRatio: false,

        plugins: {
          legend: {
            display: false,
          },
        },

        scales: {
          y: {
            beginAtZero: true,

            grid: {
              color: '#eeeeee',
            },
          },

          x: {
            grid: {
              display: false,
            },
          },
        },
      },
    });
  }

  loadPieChart() {
    new Chart(this.pieChartCanvas.nativeElement, {
      type: 'pie',

      data: {
        labels: this.bloodGroupChart.labels,
        datasets: [
          {
            data: this.bloodGroupChart.data,
            backgroundColor: [
              '#dc3545',
              '#0d6efd',
              '#198754',
              '#ffc107',
              '#20c997',
              '#6610f2',
              '#fd7e14',
              '#6f42c1',
            ],
          },
        ],
      },
    });
  }

  stats = [
    {
      title: 'Total Donors',
      value: 245,
      icon: 'fa-users',
      color: '#0d6efd',
      growth: '+12%',
    },
    {
      title: 'Blood Requests',
      value: 82,
      icon: 'fa-droplet',
      color: '#dc3545',
      growth: '+8%',
    },
    {
      title: 'Pending Requests',
      value: 18,
      icon: 'fa-clock',
      color: '#ffc107',
      growth: '+3%',
    },
    {
      title: 'Accepted Requests',
      value: 64,
      icon: 'fa-circle-check',
      color: '#198754',
      growth: '+15%',
    },
  ];
  // 📊 Blood Requests by Month
  bloodRequestChart = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    data: [12, 19, 8, 15, 22, 30],
  };

  // 🩸 Blood Group Distribution
  bloodGroupChart = {
    labels: ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-', 'AB-'],
    data: [30, 25, 40, 10, 5, 8, 12, 3],
  };

  //BLOOD REQUESTS TABLE DATA
  recentRequests = [
    {
      patient: 'Rahul Sharma',
      group: 'A+',
      city: 'Bhubaneswar',
      units: 2,
      status: 'Pending',
    },

    {
      patient: 'Priya Patel',
      group: 'O+',
      city: 'Cuttack',
      units: 1,
      status: 'Accepted',
    },

    {
      patient: 'Amit Kumar',
      group: 'B+',
      city: 'Puri',
      units: 3,
      status: 'Pending',
    },

    {
      patient: 'Sneha Das',
      group: 'AB+',
      city: 'Rourkela',
      units: 2,
      status: 'Completed',
    },
  ];

  //RECENT DONORS TABLE DATA
  recentDonors = [
    {
      image: 'https://i.pravatar.cc/150?img=1',
      name: 'Rahul Sharma',
      bloodGroup: 'A+',
      city: 'Bhubaneswar',
      phone: '9876543210',
      status: 'Active',
    },
    {
      image: 'https://i.pravatar.cc/150?img=2',
      name: 'Priya Das',
      bloodGroup: 'O+',
      city: 'Cuttack',
      phone: '9123456789',
      status: 'Active',
    },
    {
      image: 'https://i.pravatar.cc/150?img=3',
      name: 'Amit Kumar',
      bloodGroup: 'B-',
      city: 'Puri',
      phone: '9988776655',
      status: 'Inactive',
    },
    {
      image: 'https://i.pravatar.cc/150?img=4',
      name: 'Sneha Patra',
      bloodGroup: 'AB+',
      city: 'Rourkela',
      phone: '9001122334',
      status: 'Active',
    },
  ];
}
