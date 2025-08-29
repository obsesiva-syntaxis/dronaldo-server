import { Injectable, Logger } from '@nestjs/common';
import { SerialPort } from 'serialport';
import { DronConnGateway } from './dron-conn.gateway';

@Injectable()
export class DronConnService {
  private readonly logger = new Logger(DronConnService.name);
  private port: SerialPort;

  constructor(private readonly dronConnGateway: DronConnGateway) {
    this.port = new SerialPort({
      path: 'COM3',   // COM3 (Windows) o /dev/ttyUSB0 (Linux)
      baudRate: 115200,
    });

    this.port.on('data', (data: Buffer) => {
      const msg = data.toString().trim();
      this.logger.log(`Dato recibido: ${msg}`);
      this.dronConnGateway.broadcastData(msg);
    });
  }
}
