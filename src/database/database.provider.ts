import 'reflect-metadata';
import { createConnection, Connection, ConnectionOptions } from 'typeorm';
import AppProvider from './entities/AppProvider';
import PdoaConfig from './entities/PdoaConfig';
import ApControllerConfig from './entities/ApControllerConfig';
import dotenv from "dotenv";
import PdoaUser from './entities/PdoaUser';

dotenv.config();

export class DatabaseProvider {
  private static connection: Connection;

  public static async getConnection(): Promise<Connection> {
    if (DatabaseProvider.connection) {
      return DatabaseProvider.connection;
    }
    let connectionOpts: ConnectionOptions = {
      type: 'mssql',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 1433,
      username: process.env.DB_USERNAME || 'sa',
      password: process.env.DB_PASSWORD || 'ags@1',
      database: process.env.DB_NAME || 'testnode',
      entities: [
        AppProvider,
        PdoaConfig,
        ApControllerConfig,
        PdoaUser
      ],
      extra: {
        trustedConnection: true
      },
      synchronize: false,
    };
    DatabaseProvider.connection = await createConnection(connectionOpts);
    return DatabaseProvider.connection;
  }
}