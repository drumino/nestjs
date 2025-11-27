import {Controller, Get} from '@nestjs/common';
import {VehiculeService} from "./vehicule.service";

@Controller('vehicule')
export class VehiculeController {
    constructor(private vehiculeService: VehiculeService) {}

    @Get('run')
    run() {
        return this.vehiculeService.fonctionner();
    }
}
