import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientService } from '../../services/patient.service';
import { RendezVousService } from '../../services/rendezvous.service';
import { MedecinService } from '../../services/medecin.service';
import { RouterLink } from '@angular/router';
import {
  LucideAngularModule,
  Users,
  UserRound,
  CalendarCheck,
  Clock,
  ArrowUpRight,
  Calendar as CalendarIcon,
  Plus,
  Info,
  CalendarDays
} from 'lucide-angular';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    LucideAngularModule
  ],
   templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  patientCount = 0;
  medecinCount = 0;
  todayAppointments = 0;
  upcomingAppointments = 0;
  recentPatients: any[] = [];
  nextAppointments: any[] = [];
  today = new Date();

  readonly Users = Users;
  readonly UserRound = UserRound;
  readonly CalendarCheck = CalendarCheck;
  readonly Clock = Clock;
  readonly ArrowUpRight = ArrowUpRight;
  readonly CalendarIcon = CalendarIcon;
  readonly Plus = Plus;
  readonly Info = Info;
  readonly CalendarDays = CalendarDays;

  constructor(
    private patientService: PatientService,
    private medecinService: MedecinService,
    private rvService: RendezVousService
  ) { }

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats() {
    this.patientService.getAll().subscribe(data => {
      this.patientCount = data.length;
      this.recentPatients = data.slice(0, 4);
    });

    this.medecinService.getAll().subscribe(data => {
      this.medecinCount = data.length;
    });

    this.rvService.getAll().subscribe(data => {
      const todayStr = new Date().toISOString().split('T')[0];
      this.todayAppointments = data.filter(rv => {
        const d = new Date(rv.date).toISOString().split('T')[0];
        return d === todayStr;
      }).length;

      this.upcomingAppointments = data.filter(rv => new Date(rv.date) >= new Date()).length;
      this.nextAppointments = data.slice(0, 5);
    });
  }
}
