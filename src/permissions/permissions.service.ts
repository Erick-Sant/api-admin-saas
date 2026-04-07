import { Injectable } from '@nestjs/common';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';

@Injectable()
export class PermissionsService {
  create(createPermissionDto: CreatePermissionDto) {
    return {
      message: 'This action adds a new permission',
      data: createPermissionDto
    };
  }

  findAll() {
    return `This action returns all permissions`;
  }

  findOne(id: number) {
    return `This action returns a #${id} permission`;
  }

  update(id: number, updatePermissionDto: UpdatePermissionDto) {
    return {
      message: `This action updates a #${id} permission`,
      data: updatePermissionDto
    };
  }

  remove(id: number) {
    return `This action removes a #${id} permission`;
  }
}
