import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientService } from '../../../services/patient.service';
import { RendezVousService } from '../../../services/rendezvous.service';
import { Patient, RendezVous } from '../../../models/models';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-patient-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './patient-detail.component.html',
  styleUrls: ['./patient-detail.component.css']
})
export class PatientDetailComponent implements OnInit {
  patient?: Patient;
  history: RendezVous[] = [];

  constructor(
    private patientService: PatientService,
    private rvService: RendezVousService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.patientService.getById(id).subscribe(data => this.patient = data);
      this.rvService.getAll({ patientId: id }).subscribe(data => this.history = data);
    }
  }
}
