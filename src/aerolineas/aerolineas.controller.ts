import { Controller, Delete, Get, Post, Put, Param, ParseIntPipe, Body } from '@nestjs/common';
import { AerolineasService } from './aerolineas.service';
import { Aerolinea } from './model/aerolinea';
import { CreateAerolineaDto } from './dto/create-aerolinea.dto';


@Controller('aerolineas')
export class AerolineasController {

    constructor(private aerolineasService: AerolineasService) {}

    @Get()
    getAll(): Aerolinea[] {
        return this.aerolineasService.getAllAerolineas();
    }

    @Get(':id')
    getOne(@Param('id', ParseIntPipe) id: number): Aerolinea {
        return this.aerolineasService.getAerolineaById(id);
    }

    @Post()
    create(@Body() nuevaAerolinea: CreateAerolineaDto): Aerolinea {
        return this.aerolineasService.createAerolinea(nuevaAerolinea);
    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() aerolineaActualizada: CreateAerolineaDto): Aerolinea {
        return this.aerolineasService.updateAerolinea(id, aerolineaActualizada);
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number): void {
        this.aerolineasService.deleteAerolinea(id);
    }

}
