import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SaferHazardInformationDocument = HydratedDocument<SaferHazardInformation>;

@Schema({ collection: 'safer_hazard_information', timestamps: false })
export class SaferHazardInformation {
  @Prop({ required: true })
  site: string;

  @Prop({ required: true })
  hazard: string;

  @Prop({ required: true })
  hazard_information: string;
}

export const SaferHazardInformationSchema = SchemaFactory.createForClass(SaferHazardInformation);