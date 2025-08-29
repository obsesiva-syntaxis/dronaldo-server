import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { DronConnService } from './dron-conn.service';

@WebSocketGateway({ cors: { origin: '*' } })
export class DronConnGateway {
  @WebSocketServer()
  server: Server;

  broadcastData(message: string) {
    this.server.emit('serialData', message);
  }
}
