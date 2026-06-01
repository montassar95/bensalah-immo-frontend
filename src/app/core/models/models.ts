export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  email: string;
  nom: string;
  role: string;
}

export interface Bien {
  id: number;
  titre: string;
  description: string;
  typeBien: TypeBien;
  typeLocation: TypeLocation;
  statut: StatutBien;
  zone: string;
  adresse: string;
  prix: number;
  devise: string;
  chambres: number;
  sallesDeBain: number;
  surface: number;
  piscine: boolean;
  vueMer: boolean;
  wifi: boolean;
  parking: boolean;
  climatisation: boolean;
  jardin: boolean;
  animaux: boolean;
  meuble: boolean;
  featured: boolean;
  images: string[];
  videoUrls: string[];
  rating: number;
  nombreAvis: number;
  createdAt: string;
}

export interface ReservationRequest {
  bienId: number;
  clientNom: string;
  clientPrenom: string;
  clientEmail: string;
  clientTelephone: string;
  clientPays: string;
  clientMessage: string;
  dateArrivee: string;
  dateDepart: string;
  nombrePersonnes: number;
}

export interface ReservationResponse {
  id: number;
  bienId: number;
  bienTitre: string;
  clientNom: string;
  clientPrenom: string;
  clientEmail: string;
  clientTelephone: string;
  clientPays: string;
  clientMessage: string;
  dateArrivee: string;
  dateDepart: string;
  nombrePersonnes: number;
  statut: StatutReservation;
  notesAdmin: string;
  createdAt: string;
}

export interface ContactRequest {
  nom: string;
  email: string;
  telephone: string;
  pays: string;
  sujet: string;
  message: string;
}

export interface Notification {
  id: number;
  type: string;
  titre: string;
  message: string;
  referenceId: number;
  referenceType: string;
  lu: boolean;
  createdAt: string;
}

export interface DashboardStats {
  totalBiens: number;
  biensActifs: number;
  totalReservations: number;
  reservationsEnAttente: number;
  messagesNonLus: number;
  notificationsNonLues: number;
}

export interface BienRequest {
  titre: string;
  description: string;
  typeBien: string;
  typeLocation: string;
  zone: string;
  adresse: string;
  prix: number;
  chambres: number;
  sallesDeBain: number;
  surface: number;
  piscine: boolean;
  vueMer: boolean;
  wifi: boolean;
  parking: boolean;
  climatisation: boolean;
  jardin: boolean;
  animaux: boolean;
  meuble: boolean;
  featured: boolean;
  videoUrls: string[];
}
export type TypeBien =
  'VILLA' | 'APPARTEMENT' | 'DAR' | 'STUDIO' |
  'LOCAL_COMMERCIAL' | 'GARAGE' | 'BUREAU' | 'ENTREPOT';

export type TypeLocation = 'VACANCES' | 'LONG_SEJOUR' | 'COMMERCIAL';

export type StatutBien = 'DISPONIBLE' | 'RESERVE' | 'OCCUPE' | 'INACTIF';

export type StatutReservation =
  'EN_ATTENTE' | 'CONFIRMEE' | 'ANNULEE' | 'TERMINEE';