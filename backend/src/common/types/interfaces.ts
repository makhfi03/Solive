import {
  EtatNonConformite,
  GraviteIncident,
  Role,
  StatutChantier,
} from './enums';

export interface JwtPayload {
  sub: string;
  email: string;
  role: Role;
}

export interface UserProfile {
  id: string;
  nom: string;
  email: string;
  role: Role;
  createdAt: Date;
}

export interface ChantierContract {
  id: string;
  nom: string;
  ville: string;
  adresse: string;
  statut: StatutChantier;
  dateDebut: Date;
  dateFinPrevue: Date;
  avancementGlobal: number;
  chefChantierId: string | null;
  conducteurId: string;
  createdAt: Date;
}

export interface LotTechniqueContract {
  id: string;
  nom: string;
  budgetPrevu: number;
  avancement: number;
  chantierId: string;
}

export interface RapportJournalierContract {
  id: string;
  date: Date;
  meteo: string;
  effectifPresent: number;
  commentaire: string;
  avancementConstate: number;
  chantierId: string;
  auteurId: string;
  createdAt: Date;
}

export interface NonConformiteContract {
  id: string;
  titre: string;
  description: string;
  gravite: GraviteIncident;
  etat: EtatNonConformite;
  commentaireCloture: string | null;
  chantierId: string;
  declareParId: string;
  clotureParId: string | null;
  createdAt: Date;
  clotureAt: Date | null;
}
