import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(private readonly dataSource: DataSource) { }
  async onModuleInit() {
    try {
      if (this.dataSource.isInitialized) {
        Logger.log('Database connected ✅');
      }
    } catch (error) {
      Logger.error('❌ Database connection failed');
      Logger.error(error);
    }
  }
}
