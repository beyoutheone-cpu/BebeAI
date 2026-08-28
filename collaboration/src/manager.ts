import { Server as SocketServer } from 'socket.io';

export interface Workspace {
  id: string;
  name: string;
  members: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Cursor {
  userId: string;
  x: number;
  y: number;
  color: string;
}

export class CollaborationManager {
  private workspaces: Map<string, Workspace> = new Map();
  private cursors: Map<string, Cursor> = new Map();
  private io: SocketServer;

  constructor(io: SocketServer) {
    this.io = io;
    this.setupSocketHandlers();
  }

  private setupSocketHandlers(): void {
    this.io.on('connection', (socket) => {
      console.log(`User connected: ${socket.id}`);

      // Join workspace
      socket.on('join-workspace', (workspaceId) => {
        socket.join(`workspace:${workspaceId}`);
        this.io.to(`workspace:${workspaceId}`).emit('user-joined', { userId: socket.id });
      });

      // Leave workspace
      socket.on('leave-workspace', (workspaceId) => {
        socket.leave(`workspace:${workspaceId}`);
        this.io.to(`workspace:${workspaceId}`).emit('user-left', { userId: socket.id });
      });

      // Update cursor
      socket.on('cursor-move', (data) => {
        this.cursors.set(socket.id, {
          userId: socket.id,
          x: data.x,
          y: data.y,
          color: data.color,
        });
        this.io.emit('cursors-updated', Array.from(this.cursors.values()));
      });

      // Document changes
      socket.on('document-change', (data) => {
        this.io.to(`workspace:${data.workspaceId}`).emit('document-updated', data);
      });

      // Disconnect
      socket.on('disconnect', () => {
        this.cursors.delete(socket.id);
        console.log(`User disconnected: ${socket.id}`);
      });
    });
  }

  createWorkspace(id: string, name: string, members: string[]): Workspace {
    const workspace: Workspace = {
      id,
      name,
      members,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.workspaces.set(id, workspace);
    return workspace;
  }

  getWorkspace(id: string): Workspace | undefined {
    return this.workspaces.get(id);
  }

  addMember(workspaceId: string, userId: string): void {
    const workspace = this.workspaces.get(workspaceId);
    if (workspace && !workspace.members.includes(userId)) {
      workspace.members.push(userId);
      workspace.updatedAt = new Date();
    }
  }
}
