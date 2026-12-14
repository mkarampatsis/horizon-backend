import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SaferDropdownMenuDocument = HydratedDocument<SaferDropdownMenu>;

@Schema({ collection: 'safer_dropdown_menu', timestamps: false })
export class SaferDropdownMenu {
  @Prop({ required: true })
  level_1_country: string;

  @Prop({ required: true })
  level_2_island: string;

  @Prop({ required: true })
  level_3_site: string;

  @Prop({ required: true })
  level_4_hazard: string;

  @Prop({ required: true })
  level_5_scenario: string;

  @Prop({ required: true })
  panel: string;

  @Prop({ required: true })
  control: string;

  @Prop({ required: true })
  option: string;

  @Prop({ required: true })
  default: string;

  @Prop({ required: true })
  shown_when: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  status: string;
}

export const SaferDropdownMenuSchema = SchemaFactory.createForClass(SaferDropdownMenu);
