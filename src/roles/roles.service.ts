import { Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Injectable()
export class RolesService {
  create(createRoleDto: CreateRoleDto) {
    return { message: 'This action adds a new role', data: createRoleDto };
  }

  findAll() {
    return `This action returns all roles`;
  }

  findOne(id: number) {
    return `This action returns a #${id} role`;
  }

  update(id: number, updateRoleDto: UpdateRoleDto) {
    return {
      message: `This action updates a #${id} role`,
      data: updateRoleDto
    };
  }

  remove(id: number) {
    return `This action removes a #${id} role`;
  }
}
