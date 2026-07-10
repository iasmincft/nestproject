import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class TasksService {

  private tasks: Task[] = [
    {
      id: 1,
      name: 'Tarefa 1',
      description: 'Descrição da tarefa 1',
      completed: false,
    }
  ];
  
  allTasks() {
    return this.tasks;
  }

  oneTask(id: number){
    const task = this.tasks.find( task => task.id === id);

    if(task) return task;

    throw new HttpException('Tarefa não encontrada', HttpStatus.NOT_FOUND);
    //exception nativa do nest
    //throw new NotFoundException('Tarefa não encontrada');
  }

  create(createTaskDto: CreateTaskDto) {
    const newId = this.tasks.length + 1;

    const newTask = {
      id: newId, 
      ...createTaskDto,
      completed: false 
    }

    this.tasks.push(newTask)
    return newTask
  }

  update(id: number, updateTaskDto: UpdateTaskDto){
    const taskIndex = this.tasks.findIndex(task => task.id === id)

    if(taskIndex < 0){
      throw new HttpException('Tarefa não encontrada', HttpStatus.NOT_FOUND);
    }

      const taskItem = this.tasks[taskIndex]

      this.tasks[taskIndex] = {
        ...taskItem,
        ...updateTaskDto,
      }
    
    return this.tasks[taskIndex]
  }

  delete(id: string){
    const taskIndex = this.tasks.findIndex(task => task.id === Number(id))

    if(taskIndex < 0){
      throw new HttpException('Tarefa não encontrada', HttpStatus.NOT_FOUND);
    }
    
    this.tasks.splice(taskIndex, 1)

    return{
      message: "Tarefa excluida com sucesso!"
    }
  }
  
}
