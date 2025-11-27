import { Injectable } from '@nestjs/common';

@Injectable()
export class MoteurRepository {
    private status = 'OFF';

    start() {
        this.status = 'ON';
        return 'Moteur démarré';
    }

    getStatus() {
        return this.status;
    }
}
