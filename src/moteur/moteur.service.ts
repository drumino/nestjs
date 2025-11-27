import { Injectable } from '@nestjs/common';
import {MoteurRepository} from "./moteur.repository/moteur.repository";


@Injectable()
export class MoteurService {
    constructor(private moteurRepo: MoteurRepository) {}

    demarrer() {
        return this.moteurRepo.start();
    }

    statut() {
        return this.moteurRepo.getStatus();
    }
}
