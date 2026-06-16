import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RendezVousService } from '../../../services/rendezvous.service';
import { PatientService } from '../../../services/patient.service';
import { MedecinService } from '../../../services/medecin.service';
import { Patient, Medecin, RendezVous } from '../../../models/models';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-rendezvous-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
   templateUrl: './rendezvous-form.component.html',
  })
export class RendezVousFormComponent implements OnInit {
  rv: any = { patient: '', medecin: '', date: '', heure: '', motif: '', statut: 'En attente' };
  patients: Patient[] = [];
  medecins: Medecin[] = [];
  isEdit = false;

  constructor(
    private rvService: RendezVousService,
    private patientService: PatientService,
    private medecinService: MedecinService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadData();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.rvService.getById(id).subscribe(data => {
        this.rv = data;
        if (typeof data.patient === 'object') this.rv.patient = data.patient._id;
        if (typeof data.medecin === 'object') this.rv.medecin = data.medecin._id;
        if (this.rv.date) this.rv.date = new Date(this.rv.date).toISOString().split('T')[0];
      });
    }
  }

  loadData() {
    this.patientService.getAll().subscribe(data => this.patients = data);
    this.medecinService.getAll().subscribe(data => this.medecins = data);
  }

  saveRV() {
    const request = this.isEdit
      ? this.rvService.update(this.rv._id!, this.rv)
      : this.rvService.create(this.rv);

    request.subscribe({
      next: () => {
        Swal.fire({ title: 'Réussi !', icon: 'success', timer: 2000, showConfirmButton: false });
        this.router.navigate(['/rendezvous']);
      }
    });
  }
}
