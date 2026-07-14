import { Body, Controller, Get, Param, ParseIntPipe, Post, Patch, Delete, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService){}

  @Get()
  getAllUsers(@Query() paginationDto: PaginationDto){
    return this.userService.allUsers;
  }


  @Get(':id')
  findOneUser(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findOne(id)
  }

  @Post()
  createuser(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto)
  }

  @Patch(':id')
  updateUser(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto){
    return this.userService.update(id, updateUserDto)
  }

  @Delete(':id')
  deleteUser (@Param('id', ParseIntPipe)id: number) {
    return this.userService.delete(id)
  }
}