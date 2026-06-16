import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Medecin } from '../../../models/models';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { MedecinService } from '../../../services/medecin.service';

@Component({
  selector: 'app-medecin-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
 templateUrl: './medecin-form.component.html',
})
export class MedecinFormComponent implements OnInit {
  medecin: Medecin = { nom: '', prenom: '', specialite: '', email: '', telephone: '' };
  isEdit = false;

  constructor(
    private medecinService: MedecinService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.medecinService.getById(id).subscribe(data => this.medecin = data);
    }
  }

  saveMedecin() {
    const request = this.isEdit
      ? this.medecinService.update(this.medecin._id!, this.medecin)
      : this.medecinService.create(this.medecin);

    request.subscribe({
      next: () => {
        Swal.fire({ title: 'Succès', icon: 'success', timer: 2000, showConfirmButton: false });
        this.router.navigate(['/medecins']);
      }
    });
  }
}
