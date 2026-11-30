import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  constructor(private readonly config: ConfigService) {}

  async send(to: string, subject: string, text: string) {
    const host = this.config.get<string>('SMTP_HOST');
    if (!host) {
      if (this.config.get<string>('NODE_ENV') === 'production') throw new Error('SMTP_HOST must be configured in production');
      this.logger.log(`Email to ${to}: ${subject}\n${text}`);
      return;
    }
    const user = this.config.get<string>('SMTP_USER');
    const pass = this.config.get<string>('SMTP_PASSWORD');
    const transporter = nodemailer.createTransport({
      host,
      port: Number(this.config.get('SMTP_PORT') || 587),
      secure: this.config.get('SMTP_SECURE') === 'true',
      ...(user && pass ? { auth: { user, pass } } : {}),
    });
    await transporter.sendMail({ from: this.config.get<string>('EMAIL_FROM'), to, subject, text });
  }
}
