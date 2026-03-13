import { Injectable } from '@nestjs/common';
import { Aerolinea } from './model/aerolinea';
import { CreateAerolineaDto } from './dto/create-aerolinea.dto';

@Injectable()
export class AerolineasService {

    private aerolineas: Aerolinea[] = [];
    private idContador = 1;
    
    createAerolinea(nuevaAerolineaDto: CreateAerolineaDto): Aerolinea {
        const aerolinea: Aerolinea = {
            id: this.idContador,
            nombre: nuevaAerolineaDto.nombre,
            pais: nuevaAerolineaDto.pais,
            fundacion: nuevaAerolineaDto.fundacion
        };
        this.aerolineas.push(aerolinea);
        this.idContador += 1;
        return aerolinea;
    }

    getAllAerolineas(): Aerolinea[] {
        return this.aerolineas;
    }

    getAerolineaById(id: number): Aerolinea {
        return this.aerolineas.find((aerolinea) => aerolinea.id === id)!;
    }

    updateAerolinea(id: number, aerolineaActualizada: CreateAerolineaDto): Aerolinea {
        const aerolineaUpdate = this.getAerolineaById(id);
        if (aerolineaUpdate) {
            aerolineaUpdate.nombre = aerolineaActualizada.nombre;
            aerolineaUpdate.pais = aerolineaActualizada.pais;
            aerolineaUpdate.fundacion = aerolineaActualizada.fundacion;
        }
        return aerolineaUpdate;
    }

    deleteAerolinea(id: number): void {
        this.aerolineas = this.aerolineas.filter((aerolinea) => aerolinea.id !== id);
    }



}
