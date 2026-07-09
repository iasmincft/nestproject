/*DTO - Data Transfer Object - é um padrão de projeto usado para transferir dados entre subsistemas de um aplicativo. DTOs são objetos simples que não contêm nenhuma lógica de negócios, mas apenas atributos para armazenar dados. Eles são usados para encapsular os dados que precisam ser transferidos entre diferentes camadas ou componentes de um sistema, como entre a camada de apresentação e a camada de serviço, ou entre a camada de serviço e a camada de persistência.

- Validar e transformar dados
- Representar quais dados e em quais formatos uma determinada camada aceita e trabalha
*/

import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateTaskDto{

  @IsString({message: 'O nome da tarefa deve ser um texto'})
  @MinLength(5, {message: 'O nome da tarefa deve ter pelo menos 5 caracteres'})
  @IsNotEmpty()
  readonly name: string;

  @IsString()
  @MinLength(5)
  @IsNotEmpty()
  readonly description: string;

}