import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../../../services/patient.service';
import { Patient } from '../../../models/models';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.css']
})
export class PatientFormComponent implements OnInit {
  patient: Patient = { nom: '', prenom: '', email: '', telephone: '', dateNaissance: '', adresse: '', photo: '' };
  isEdit = false;

  constructor(
    private patientService: PatientService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.patientService.getById(id).subscribe(data => {
        this.patient = data;
        if (this.patient.dateNaissance) {
          this.patient.dateNaissance = new Date(this.patient.dateNaissance).toISOString().split('T')[0];
        }
      });
    }
  }

  onPhotoSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.patient.photo = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  savePatient() {
    const request = this.isEdit
      ? this.patientService.update(this.patient._id!, this.patient)
      : this.patientService.create(this.patient);

    request.subscribe({
      next: () => {
        Swal.fire({
          title: 'Succès !',
          text: this.isEdit ? 'Profil mis à jour' : 'Patient enregistré',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false,
          background: '#ffffff',
          color: '#0f172a'
        });
        this.router.navigate(['/patients']);
      }
    });
  }
}
