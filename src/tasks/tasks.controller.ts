import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly taksService: TasksService) {}

  @Get()
  getTasks() {
    return this.taksService.allTasks();
  }

  @Get(':id')
  getOneTask(@Param('id', ParseIntPipe) id: number) {
    console.log(id);
    return this.taksService.oneTask(id);
  }

  @Post()
  createTask(@Body() createTaskDto: CreateTaskDto) {
    return this.taksService.create(createTaskDto);
  }

  @Patch(':id')
  updateTask(@Param('id', ParseIntPipe) id: number, @Body() updateTaskDto: UpdateTaskDto) {
    return this.taksService.update(id, updateTaskDto)
  }

  @Delete(':id')
  deleteTask(@Param('id') id: string) {
    return this.taksService.delete(id)
  }
}
