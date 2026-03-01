
export interface WPFile {
  path: string;
  content: string;
  description: string;
}

export interface GeneratedPlugin {
  name: string;
  prefix: string;
  description: string;
  files: WPFile[];
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
