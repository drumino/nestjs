import { Injectable } from '@nestjs/common';
import {AudioRepository} from "./audio.repository/audio.repository";

@Injectable()
export class AudioService {
    constructor(private audioRepo: AudioRepository) {}

    jouer() {
        return this.audioRepo.playMusic();
    }}
