import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
// import FilterQuery from 'mongoose';
import { SaferDropdownMenu, SaferDropdownMenuDocument } from './schemas/safer-dropdown-menu.schema.js';
import { SaferSiteInformation, SaferSiteInformationDocument } from './schemas/safer-site-information.schema.js';
import { SaferHazardInformation, SaferHazardInformationDocument } from './schemas/safer-hazard-information.schema.js';
import { SaferCriticalPoints, SaferCriticalPointsDocument } from './schemas/safer-critical-points.schema.js';

// import {
//   FilterDropdownMenuDto,
//   CreateDropdownMenuDto,
// } from './dto/safer-dropdown-menu.dto.js';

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
    @InjectModel(SaferSiteInformation.name)
    private readonly siteInformationModel: Model<SaferSiteInformationDocument>,
    @InjectModel(SaferHazardInformation.name)
    private readonly hazardInformationModel: Model<SaferHazardInformationDocument>,
    @InjectModel(SaferCriticalPoints.name)
    private readonly criticalPointsModel: Model<SaferCriticalPointsDocument>
  ) {}

  // DropDown Memu
  async getDropDownMenu(): Promise<SaferDropdownMenu[]> {
    const query = this.dropdownModel.find().exec();

    return query;
  }
  
  // Site Information
    async getAllSiteInformation(): Promise<SaferSiteInformation[]> {
    const result = await this.siteInformationModel.find().exec();
    if (!result) { 
      throw new NotFoundException('Site Information Not Found');
    }
    return result;
  }
  
  // Get Site Information
  async getSiteInformation(
    country: string,
    site: string,
  ): Promise<SaferSiteInformation> {
    const result = await this.siteInformationModel
      .findOne({ country, site })
      .exec();
    if (!result) { 
      throw new NotFoundException('Site Information Not Found');
    }
    return result;
  }

  // Get Hazard Information
  async getHazardInformation(
    site: string,
    hazard: string,
  ): Promise<SaferHazardInformation> {
    const result = await this.hazardInformationModel
      .findOne({ site, hazard })
      .exec();
    if (!result) { 
      throw new NotFoundException('Hazard Information Not Found');
    }
    return result;
  }
  
  // Critical Points
  async getAllCriticalPoints(): Promise<SaferCriticalPoints[]> {
    const result = await this.criticalPointsModel.find().exec();
    if (!result) { 
      throw new NotFoundException('Critical Points Not Found');
    }
    return result;
  }
  
  // async create(dto: CreateDropdownMenuDto): Promise<SaferDropdownMenu> {
  //   const created = new this.dropdownModel(dto);
  //   return created.save();
  // }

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

  // async findOne(id: string): Promise<SaferDropdownMenu> {
  //   const record = await this.dropdownModel.findById(id).exec();
  //   if (!record) {
  //     throw new NotFoundException(`Dropdown entry with ID "${id}" not found`);
  //   }
  //   return record;
  // }
}
