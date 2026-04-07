import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>
  ) {}

  findAll() {
    return this.userRepository.find({
      relations: ['roles', 'roles.permissions'],
      order: {
        id: 'ASC'
      }
    });
  }

  findOne(id: number) {
    return this.userRepository.findOne({
      where: { id },
      relations: ['roles', 'roles.permissions']
    });
  }

  findByEmail(email: string) {
    return this.userRepository.findOne({
      where: { email },
      relations: ['roles', 'roles.permissions']
    });
  }

  create(body: Partial<User>) {
    const newUser = this.userRepository.create(body);
    return this.userRepository.save(newUser);
  }

  async update(id: number, body: Partial<User>) {
    const payload = { ...body };
    const roleToUpdate = (payload as unknown as { role?: string }).role;
    delete (payload as unknown as { role?: string }).role;

    if (payload.password) {
      payload.password = await bcrypt.hash(payload.password, 10);
    }

    if (Object.keys(payload).length > 0) {
      await this.userRepository.update(id, payload);
    }

    if (roleToUpdate) {
      const user = await this.findOne(id);
      const roleRelation = this.userRepository.metadata.relations.find(
        (r) => r.propertyName === 'roles'
      );

      if (roleRelation && user) {
        const roleTarget = roleRelation.type as Function;
        const newRole = await this.userRepository.manager
          .createQueryBuilder(roleTarget, 'role')
          .where('role.name = :name', { name: roleToUpdate })
          .getOne();

        if (newRole) {
          if (user.roles && user.roles.length > 0) {
            await this.userRepository
              .createQueryBuilder()
              .relation(User, 'roles')
              .of(id)
              .remove(user.roles);
          }
          await this.userRepository
            .createQueryBuilder()
            .relation(User, 'roles')
            .of(id)
            .add(newRole);
        }
      }
    }

    console.log('🚨 Update exitoso:', { ...payload, ...(roleToUpdate && { role: roleToUpdate }) });

    return this.findOne(id);
  }

  async remove(id: number) {
    const user = await this.findOne(id);
    if (!user) throw new NotFoundException('Usuario no encontrado');
    user.isActive = false;
    return this.userRepository.save(user);
  }

  async assignRole(userId: number, roleId: number) {
    try {
      await this.userRepository.createQueryBuilder().relation(User, 'roles').of(userId).add(roleId);
    } catch {
      return this.findOne(userId);
    }
    return this.findOne(userId);
  }
}
