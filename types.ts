
export interface PlantAnalysis {
  healthStatus: string;
  diseaseName: string;
  severity: string;
  treatment: string;
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export interface ToastMessage {
  message: string;
  type: 'error' | 'success';
}
