import { Injectable } from '@nestjs/common';
import {MoteurService} from "../moteur/moteur.service";
import {GenerateurService} from "../generateur/generateur.service";
import {PhareService} from "../phare/phare.service";
import {AudioService} from "../audio/audio.service";
import {VehiculeRepository} from "./vehicule.repository/vehicule.repository";

@Injectable()
export class VehiculeService {
    constructor(
        private moteur: MoteurService,
        private generateur: GenerateurService,
        private phare: PhareService,
        private audio: AudioService,
        private vehiculeRepo: VehiculeRepository,
    ) {}

    fonctionner() {
        const m = this.moteur.demarrer();
        const g = this.generateur.generer();
        const p = this.phare.allumer();
        const a = this.audio.jouer();
        const v = this.vehiculeRepo.operate();

        return { m, g, p, a, v };
    }
}
