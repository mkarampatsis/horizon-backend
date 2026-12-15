import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SaferSiteInformationDocument = HydratedDocument<SaferSiteInformation>;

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
}

export const SaferSiteInformationSchema = SchemaFactory.createForClass(SaferSiteInformation);