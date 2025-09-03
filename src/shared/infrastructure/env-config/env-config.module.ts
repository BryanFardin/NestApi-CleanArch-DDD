import { Module } from '@nestjs/common'
import { ConfigModule, ConfigModuleOptions } from '@nestjs/config'
import { join } from 'node:path'
import { EnvConfigService } from './env-config.service'

@Module({
  providers: [EnvConfigService],
})
export class EnvConfigModule {
  static forRoot(
    options: ConfigModuleOptions = {},
  ): ReturnType<typeof ConfigModule.forRoot> {
    return ConfigModule.forRoot({
      ...options,
      envFilePath: [
        join(__dirname, `../../../../.env.${process.env.NODE_ENV}`),
      ],
    })
  }
}
