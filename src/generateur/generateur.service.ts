import { Injectable } from '@nestjs/common';
import {GenerateurRepository} from "./generateur.repository/generateur.repository";

@Injectable()
export class GenerateurService {
    constructor(private generateurRepo: GenerateurRepository) {}

    generer() {
        return this.generateurRepo.generatePower();
    }
}
