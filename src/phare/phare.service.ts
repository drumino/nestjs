import { Injectable } from '@nestjs/common';
import {PhareRepository} from "./phare.repository/phare.repository";

@Injectable()
export class PhareService {
    constructor(private phareRepo: PhareRepository) {}

    allumer() {
        return this.phareRepo.turnOn();
    }
}
