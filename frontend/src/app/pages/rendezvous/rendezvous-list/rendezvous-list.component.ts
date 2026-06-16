import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RendezVousService } from '../../../services/rendezvous.service';
import { MedecinService } from '../../../services/medecin.service';
import { RendezVous, Medecin } from '../../../models/models';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import {
  LucideAngularModule,
  CalendarPlus,
  Clock,
  User,
  UserRound,
  Pencil,
  Trash2,
  Search,
  RotateCcw,
  Calendar as CalendarIcon
} from 'lucide-angular';

@Component({
  selector: 'app-rendezvous-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    LucideAngularModule
  ],
   templateUrl: './rendezvous-list.component.html',
  styleUrls: ['./rendezvous-list.component.css']
})
export class RendezVousListComponent implements OnInit {
  rendezvous: RendezVous[] = [];
  filteredRendezVous: RendezVous[] = [];
  medecins: Medecin[] = [];

  filterDate: string = '';
  filterMedecin: string = '';

  readonly CalendarPlus = CalendarPlus;
  readonly CalendarIcon = CalendarIcon;
  readonly UserRound = UserRound;
  readonly RotateCcw = RotateCcw;
  readonly Clock = Clock;
  readonly Pencil = Pencil;
  readonly Trash2 = Trash2;
  readonly Search = Search;

  constructor(
    private rvService: RendezVousService,
    private medecinService: MedecinService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.rvService.getAll().subscribe(data => {
      this.rendezvous = data;
      this.applyFilters();
    });
    this.medecinService.getAll().subscribe(data => this.medecins = data);
  }

  onFilter() {
    this.applyFilters();
  }

  applyFilters() {
    this.filteredRendezVous = this.rendezvous.filter(rv => {
      let matchesDate = true;
      let matchesMedecin = true;

      if (this.filterDate) {
        const d = new Date(rv.date).toISOString().split('T')[0];
        matchesDate = d === this.filterDate;
      }

      if (this.filterMedecin) {
        matchesMedecin = rv.medecin?._id === this.filterMedecin;
      }

      return matchesDate && matchesMedecin;
    });
  }

  resetFilter() {
    this.filterDate = '';
    this.filterMedecin = '';
    this.applyFilters();
  }

  getStatusClass(statut: string) {
    switch (statut) {
      case 'Confirmé': return 'badge-confirm';
      case 'En attente': return 'badge-pending';
      case 'Annulé': return 'badge-cancel';
      default: return '';
    }
  }

  deleteRV(rv: RendezVous) {
    const patientName = rv.patient?.nom ? `${rv.patient.nom} ${rv.patient.prenom}` : 'Patient inconnu';

    Swal.fire({
      title: 'Annuler ce rendez-vous ?',
      text: `Patient: ${patientName} - ${rv.date}`,
      icon: 'warning',
      showCancelButton: true,
      background: '#ffffff',
      color: '#0f172a',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Oui, annuler',
      cancelButtonText: 'Non, garder'
    }).then((result) => {
      if (result.isConfirmed) {
        this.rvService.delete(rv._id!).subscribe(() => {
          Swal.fire({ title: 'Annulé !', icon: 'success', timer: 1500, showConfirmButton: false });
          this.loadData();
        });
      }
    });
  }
}
