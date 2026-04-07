//! Arquitectura: Capa de presentación (Controlador) que expone los endpoints del CRUD de usuarios, protegidos por autenticación JWT y autorización basada en permisos específicos.
import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { AuthGuard } from '@nestjs/passport';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { Permissions } from '../auth/decorators/permissions.decorator';

@UseGuards(AuthGuard('jwt'), PermissionsGuard) //!LINEA IMPORTANTE PARA LA BD BLOQUEA ACCESOS//
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  //!AQUI TENEMOS LOS PERMISOS PARA NUESTRA BD PARA MODIFICACIONES ETC//

  @Permissions('users.read')
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Permissions('users.read')
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Permissions('users.create')
  @Post('create')
  create(@Body() body: Partial<User>) {
    return this.usersService.create(body);
  }

  @Permissions('users.update')
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: Partial<User>) {
    return this.usersService.update(+id, body);
  }

  @Permissions('users.delete')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }

  @Permissions('users.update')
  @Post(':id/roles')
  assignRole(@Param('id') id: string, @Body() body: { roleId: number }) {
    return this.usersService.assignRole(+id, body.roleId);
  }
}
