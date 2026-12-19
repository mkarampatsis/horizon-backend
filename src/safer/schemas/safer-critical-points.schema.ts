import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SaferCriticalPointsDocument = HydratedDocument<SaferCriticalPoints>;


@Schema({ collection: 'safer_critical_points', timestamps: false })
export class SaferCriticalPoints {
  @Prop({ required: true })
  site: string;

  @Prop({ required: true })
  point: string;

  @Prop({ required: true })
  X_EGSA87_m: number;

  @Prop({ required: true })
  Y_EGSA87_m: number;

  @Prop({ required: true })
  latitude_WGS84: number;

  @Prop({ required: true })
  longitude_WGS84: number;

  @Prop({ required: true })
  still_water_depth_m: number;

  @Prop({ required: true })
  distance_to_shore_m: number;
}

export const SaferCriticalPointsSchema = SchemaFactory.createForClass(SaferCriticalPoints);