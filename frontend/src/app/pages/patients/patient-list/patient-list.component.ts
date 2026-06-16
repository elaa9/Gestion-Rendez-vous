import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import {
  LucideAngularModule,
  Search,
  UserPlus,
  Eye,
  Pencil,
  Trash2,
  Filter,
  MoreVertical,
  Phone,
  Mail,
  Calendar
} from 'lucide-angular';
import { Patient } from '../../../models/models';
import { PatientService } from '../../../services/patient.service';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    LucideAngularModule
  ],
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.css']
})
export class PatientListComponent implements OnInit {
  patients: Patient[] = [];
  filteredPatients: Patient[] = [];
  searchTerm: string = '';

  readonly UserPlus = UserPlus;
  readonly Search = Search;
  readonly Filter = Filter;
  readonly Phone = Phone;
  readonly Mail = Mail;
  readonly Calendar = Calendar;
  readonly Eye = Eye;
  readonly Pencil = Pencil;
  readonly Trash2 = Trash2;

  constructor(private patientService: PatientService) { }

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients() {
    this.patientService.getAll().subscribe(data => {
      this.patients = data;
      this.filteredPatients = data;
    });
  }

  isValidImage(url: string): boolean {
    if (!url) return false;
    // Check if it's a valid URL string (not a relative path that might break)
    return url.startsWith('http') || url.startsWith('data:image') || url.startsWith('/');
  }

  getInitials(patient: Patient): string {
    const nom = patient.nom || '';
    const prenom = patient.prenom || '';
    return (nom[0] || '') + (prenom[0] || '');
  }

  onImageError(event: any) {
    // Hide the broken image and show initials instead
    event.target.style.display = 'none';
  }

  onSearch() {
    if (!this.searchTerm) {
      this.filteredPatients = this.patients;
      return;
    }
    const term = this.searchTerm.toLowerCase();
    this.filteredPatients = this.patients.filter(p =>
      (p.nom?.toLowerCase() || '').includes(term) ||
      (p.prenom?.toLowerCase() || '').includes(term) ||
      (p.email?.toLowerCase() || '').includes(term)
    );
  }

  deletePatient(patient: Patient) {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Vous allez supprimer le dossier de ${patient.nom} ${patient.prenom}`,
      icon: 'warning',
      showCancelButton: true,
      background: '#ffffff',
      color: '#0f172a',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.patientService.delete(patient._id!).subscribe(() => {
          Swal.fire({ title: 'Supprimé !', icon: 'success', timer: 1500, showConfirmButton: false });
          this.loadPatients();
        });
      }
    });
  }
}
