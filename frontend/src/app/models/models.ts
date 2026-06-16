export interface Patient {
  _id?: string;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  dateNaissance: string | Date;
  adresse?: string;
  photo?: string;
  createdAt?: string;
}

export interface Medecin {
  _id?: string;
  nom: string;
  prenom: string;
  specialite: string;
  email: string;
  telephone: string;
  createdAt?: string;
}

export interface RendezVous {
  _id?: string;
  patient: any; 
  medecin: any;
  date: string | Date;
  heure: string;
  motif: string;
  statut: 'Confirmé' | 'En attente' | 'Annulé';
  createdAt?: string;
}
