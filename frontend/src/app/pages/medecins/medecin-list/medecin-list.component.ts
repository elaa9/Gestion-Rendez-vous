import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import {
  LucideAngularModule,
  UserPlus,
  Pencil,
  Trash2,
  Stethoscope,
  Phone,
  Mail,
  Search,
  Filter
} from 'lucide-angular';
import { Medecin } from '../../../models/models';
import { MedecinService } from '../../../services/medecin.service';

@Component({
  selector: 'app-medecin-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    LucideAngularModule
  ],
  templateUrl: './medecin-list.component.html',
  styleUrls: ['./medecin-list.component.css']
})
export class MedecinListComponent implements OnInit {
  medecins: Medecin[] = [];
  filteredMedecins: Medecin[] = [];
  searchTerm: string = '';

  readonly UserPlus = UserPlus;
  readonly Search = Search;
  readonly Filter = Filter;
  readonly Stethoscope = Stethoscope;
  readonly Phone = Phone;
  readonly Mail = Mail;
  readonly Pencil = Pencil;
  readonly Trash2 = Trash2;

  constructor(private medecinService: MedecinService) { }

  ngOnInit(): void {
    this.loadMedecins();
  }

  loadMedecins() {
    this.medecinService.getAll().subscribe(data => {
      this.medecins = data;
      this.filteredMedecins = data;
    });
  }

  onSearch() {
    if (!this.searchTerm) {
      this.filteredMedecins = this.medecins;
      return;
    }
    const term = this.searchTerm.toLowerCase();
    this.filteredMedecins = this.medecins.filter(m =>
      m.nom.toLowerCase().includes(term) ||
      m.prenom.toLowerCase().includes(term) ||
      m.specialite.toLowerCase().includes(term)
    );
  }

  deleteMedecin(medecin: Medecin) {
    Swal.fire({
      title: 'Supprimer ce médecin ?',
      text: `Dr. ${medecin.nom} ${medecin.prenom} - ${medecin.specialite}`,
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
        this.medecinService.delete(medecin._id!).subscribe(() => {
          Swal.fire({
            title: 'Supprimé !',
            icon: 'success',
            timer: 1500,
            showConfirmButton: false
          });
          this.loadMedecins();
        });
      }
    });
  }
}
