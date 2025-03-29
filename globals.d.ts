declare module "ws" {
  import { EventEmitter } from "events";
  import { Readable, Writable } from "stream";

  namespace WebSocket {
    interface Server extends EventEmitter {
      clients: Set<WebSocket>;
      handleUpgrade: (req: any, socket: any, head: any, callback: any) => void;
      shouldHandle(req: any): boolean;
    }

    interface WebSocket extends EventEmitter {
      readyState: number;
      binaryType: "nodebuffer" | "arraybuffer";
      bufferedAmount: number;
      protocol: string;
      url: string;
      on(event: string, listener: Function): this;
      on(event: "open", listener: () => void): this;
      on(event: "message", listener: (data: WebSocket.Data) => void): this;
      on(event: "error", listener: (error: Error) => void): this;
      on(event: "close", listener: () => void): this;
      on(event: "ping", listener: (data: Buffer) => void): this;
      on(event: "pong", listener: (data: Buffer) => void): this;
    }

    type Data = string | Buffer | ArrayBuffer | Buffer[];
  }

  export = WebSocket;
}
