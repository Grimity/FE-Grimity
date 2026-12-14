import { io, Socket } from "socket.io-client";

type SocketEventCallback = () => void;

class SocketManager {
  private static instance: SocketManager;
  private socket: Socket | null = null;
  private isConnected: boolean = false;
  private listeners: Set<SocketEventCallback> = new Set();

  private constructor() {}

  static getInstance(): SocketManager {
    if (!SocketManager.instance) {
      SocketManager.instance = new SocketManager();
    }
    return SocketManager.instance;
  }

  initialize(serverUrl: string): Socket {
    if (this.socket) {
      return this.socket;
    }

    // 토큰을 넘기지 않는다. 브라우저가 연결 요청에 로그인 쿠키를 실어 보내고 서버가 그것으로 인증한다.
    this.socket = io(serverUrl, {
      transports: ["websocket"],
      autoConnect: false,
    });

    this.socket.on("connect", () => {
      console.log("Socket.IO connected:", this.socket?.id);
      this.isConnected = true;
      this.notifyListeners();
    });

    this.socket.on("disconnect", (reason) => {
      console.log("Socket.IO disconnected:", reason);
      this.isConnected = false;
      this.notifyListeners();
    });

    this.socket.on("connect_error", (error) => {
      console.error("Socket.IO connection error:", error);
    });

    return this.socket;
  }

  connect(): void {
    if (!this.socket) {
      throw new Error("Socket not initialized. Call initialize() first.");
    }

    if (!this.socket.connected) {
      this.socket.connect();
    }
  }

  disconnect(): void {
    if (this.socket?.connected) {
      this.socket.disconnect();
    }
  }

  getSocket(): Socket | null {
    return this.socket;
  }

  getConnectionStatus(): boolean {
    return this.isConnected;
  }

  subscribe(callback: SocketEventCallback): () => void {
    this.listeners.add(callback);
    return () => {
      this.listeners.delete(callback);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach((callback) => callback());
  }
}

export const socketManager = SocketManager.getInstance();
