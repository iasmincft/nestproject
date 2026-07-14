import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async allUsers(paginationDto?: PaginationDto) {

    const {limit = 10, offset = 0} = paginationDto  ?? {};

    const allUsers = await this.prisma.user.findMany({
      take: limit,
      skip: offset
    });

    return allUsers
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findFirst({
      where: {
        id: id
      },
      select: {
        id: true,
        name: true,
        email: true,
      }
    })
    if(user) return user

    throw new HttpException('Usuário não econtrado', HttpStatus.BAD_REQUEST)
  }

  async create(createUserDto: CreateUserDto) {
    try {
      const user = await this.prisma.user.create({
        data:{
          name: createUserDto.name,
          email: createUserDto.email,
          passwordHash: createUserDto.password
        },
        select: {
          id: true,
          name: true,
          email: true
        }
      })
      return user;
    } catch (err) {
      throw new HttpException('Erro ao criar usuário', HttpStatus.BAD_REQUEST)
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const user = await this.prisma.user.findFirst({
        where: {
          id: id,
        },
      })

      if(!user) {
        throw new HttpException('Usuário não existe!', HttpStatus.BAD_REQUEST)
      }

      const updateUser = await this.prisma.user.update({
        where: {
          id: user.id
        },
        data:{
          name: updateUserDto.name ? updateUserDto.name : user.name,
          passwordHash: updateUserDto.password ? updateUserDto.password : user.passwordHash,
        },
        select: {
          id: true,
          name: true,
          email: true
        }
      })
      return updateUser
    } catch (err) {
      throw new HttpException('Erro ao atualizar usuário', HttpStatus.BAD_REQUEST)
    }
  }

  async delete(id: number){
    try {
      const user = await this.prisma.user.findFirst({
        where: {
          id: id
        }
      })

      if (!user) {
        throw new HttpException('Usuário não encontrado', HttpStatus.NOT_FOUND)
      }
      
      await this.prisma.user.delete({
        where: {
          id: user.id
        }
      })

      return {
        message: "Usuário deletado com sucesso!"
      }
    } catch (err) {
      throw new HttpException('Falha ao deletar esse usuário', HttpStatus.BAD_REQUEST)
      console.log(err)
    
    }
  }
}

