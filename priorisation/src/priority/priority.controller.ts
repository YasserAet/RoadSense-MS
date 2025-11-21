import { Controller, Get, Post, Patch, Query, Param, Body } from '@nestjs/common';
import { PriorityService } from './priority.service';
import { PriorityListDto, UpdateSegmentDto } from './dto/priority.dto';

@Controller('priority')
export class PriorityController {
  constructor(private readonly priorityService: PriorityService) {}

  @Get('list')
  async getPriorityList(@Query() queryDto: PriorityListDto) {
    return this.priorityService.getPriorityList(queryDto);
  }

  @Get('segment/:id')
  async getSegmentDetails(@Param('id') id: string) {
    return this.priorityService.getSegmentDetails(id);
  }

  @Post('recalculate')
  async recalculatePriorities() {
    return this.priorityService.recalculatePriorities();
  }

  @Get('intervention-plan')
  async getInterventionPlan(@Query('budget') budget?: number) {
    return this.priorityService.getInterventionPlan(budget);
  }

  @Get('statistics')
  async getStatistics() {
    return this.priorityService.getStatistics();
  }

  @Patch('segment/:id')
  async updateSegment(
    @Param('id') id: string,
    @Body() updateDto: UpdateSegmentDto,
  ) {
    return this.priorityService.updateSegment(id, updateDto);
  }
}
