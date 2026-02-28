import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { DetailsService } from './details.service';
import { CreateDetailDto } from './dto/create-detail.dto';
import { UpdateDetailDto } from './dto/update-detail.dto';

@Controller()
export class DetailsController {
  constructor(private readonly detailsService: DetailsService) {}

  @MessagePattern('createDetail')
  create(@Payload() createDetailDto: CreateDetailDto) {
    return this.detailsService.create(createDetailDto);
  }

  @MessagePattern('findAllDetails')
  findAll() {
    return this.detailsService.findAll();
  }

  @MessagePattern('findOneDetail')
  findOne(@Payload('id') id: number) {
    return this.detailsService.findOne(id);
  }

  @MessagePattern('updateDetail')
  update(
    @Payload('id') id: number,
    @Payload() updateDetailDto: UpdateDetailDto,
  ) {
    return this.detailsService.update(id, updateDetailDto);
  }

  @MessagePattern('removeDetail')
  remove(@Payload() id: number) {
    return this.detailsService.remove(id);
  }
}
