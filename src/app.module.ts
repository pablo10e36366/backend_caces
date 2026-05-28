import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AutenticacionModule } from './modulos/autenticacion/autenticacion.module';
import { UsuariosModule } from './modulos/usuarios/usuarios.module';
import { RolesModule } from './modulos/roles/roles.module';
import { IndicadoresModule } from './modulos/indicadores/indicadores.module';
import { EvidenciasModule } from './modulos/evidencias/evidencias.module';
import { ReportesModule } from './modulos/reportes/reportes.module';

@Module({
  imports: [AutenticacionModule, UsuariosModule, RolesModule, IndicadoresModule, EvidenciasModule, ReportesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
