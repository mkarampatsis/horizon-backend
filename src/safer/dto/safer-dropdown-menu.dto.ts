import { IsOptional, IsString, IsNotEmpty } from 'class-validator';

export class FilterDropdownMenuDto {
  @IsOptional()
  @IsString()
  level_1_country?: string;

  @IsOptional()
  @IsString()
  level_2_island?: string;

  @IsOptional()
  @IsString()
  level_3_site?: string;

  @IsOptional()
  @IsString()
  level_4_hazard?: string;

  @IsOptional()
  @IsString()
  level_5_scenario?: string;

  @IsOptional()
  @IsString()
  panel?: string;

  @IsOptional()
  @IsString()
  control?: string;

  @IsOptional()
  @IsString()
  status?: string;
}

export class CreateDropdownMenuDto {
  @IsString()
  @IsNotEmpty()
  level_1_country: string;

  @IsString()
  @IsNotEmpty()
  level_2_island: string;

  @IsString()
  @IsNotEmpty()
  level_3_site: string;

  @IsString()
  @IsNotEmpty()
  level_4_hazard: string;

  @IsString()
  @IsNotEmpty()
  level_5_scenario: string;

  @IsString()
  @IsNotEmpty()
  panel: string;

  @IsString()
  @IsNotEmpty()
  control: string;

  @IsString()
  @IsNotEmpty()
  option: string;

  @IsString()
  @IsNotEmpty()
  default: string;

  @IsString()
  @IsNotEmpty()
  shown_when: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  status: string;
}