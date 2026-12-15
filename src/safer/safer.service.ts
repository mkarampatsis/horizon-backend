import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
// import FilterQuery from 'mongoose';
import {
  SaferDropdownMenu,
  SaferDropdownMenuDocument,
} from './schemas/safer-dropdown-menu.schema.js';
import { 
  SaferSiteInformation, 
  SaferSiteInfromationDocument 
} from './schemas/safer-site-information.schema.js';
import { 
  FilterDropdownMenuDto, 
  CreateDropdownMenuDto 
} from './dto/safer-dropdown-menu.dto.js';

export type DropdownHierarchyField =
  | 'level_1_country'
  | 'level_2_island'
  | 'level_3_site'
  | 'level_4_hazard'
  | 'level_5_scenario'
  | 'panel'
  | 'control';

@Injectable()
export class SaferService {
  constructor(
    @InjectModel(SaferDropdownMenu.name)
    private readonly dropdownModel: Model<SaferDropdownMenuDocument>,
    private readonly siteInformationModel: Model<SaferSiteInfromationDocument>
  ) {}

  async create(dto: CreateDropdownMenuDto): Promise<SaferDropdownMenu> {
    const created = new this.dropdownModel(dto);
    return created.save();
  }

  async getDropDownMenu(): Promise<SaferDropdownMenu[]> {
    const  query = this.dropdownModel.find().exec();
    
    return query;
  }

  async getSiteInformation(country: string, site:string): Promise<SaferSiteInformation> {
    const  query = this.siteInformationModel.findOne({country: country, site:site}).exec();
    if (query) {     
      return query;
    }
    else 
      return {} 
  }

  //   async findAll(page = 1, limit = 50) {
  //   const [items, total] = await Promise.all([
  //     this.users.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).exec(),
  //     this.users.countDocuments(),
  //   ]);
  //   return { items, total, page, limit };
  // }

  // async getDistinctOptions(
  //   field: DropdownHierarchyField,
  //   filters: FilterDropdownMenuDto = {},
  // ): Promise<string[]> {
  //   const query: FilterQuery<SaferDropdownMenuDocument> = {};

  //   Object.entries(filters).forEach(([key, value]) => {
  //     if (value !== undefined && value !== '') {
  //       query[key] = value;
  //     }
  //   });

  //   return this.dropdownModel.distinct(field, query).exec();
  // }

  async findOne(id: string): Promise<SaferDropdownMenu> {
    const record = await this.dropdownModel.findById(id).exec();
    if (!record) {
      throw new NotFoundException(`Dropdown entry with ID "${id}" not found`);
    }
    return record;
  }
}
