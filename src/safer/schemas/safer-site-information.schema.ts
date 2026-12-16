import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SaferSiteInformationDocument = HydratedDocument<SaferSiteInformation>;

@Schema({ _id: false })
export class MapInfo {
  @Prop({ required: true })
  name: string;

  @Prop({ type: [Number], required: true })
  coordinates: number[];
}

const MapInfoSchema = SchemaFactory.createForClass(MapInfo);

@Schema({ collection: 'safer_site_information', timestamps: false })
export class SaferSiteInformation {
  @Prop({ required: true })
  country: string;

  @Prop({ required: true })
  site: string;

  @Prop({ required: true })
  natural_environment: string;

  @Prop({ required: true })
  historical_periods: string;

  @Prop({ required: true })
  type_of_monument: string;

  @Prop({ required: true })
  site_description: string;

  @Prop({ required: true })
  image: string;

  @Prop({ required: true })
  image_credit: string;

  @Prop({ type: MapInfoSchema, required: true })
  map: MapInfo;
}

export const SaferSiteInformationSchema = SchemaFactory.createForClass(SaferSiteInformation);