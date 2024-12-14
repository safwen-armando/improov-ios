import type { stringKey } from '@/models/generic';

export enum FILE_UPLOADER_OPTIONS {
  TAKE_PHOTO = 'take_photo',
  PHOTO_ALBUMS = 'photo_albums',
  FILES = 'files'
}

export enum UPLOADING_STATUS {
  PENDING = 'uploading_pending',
  ACTIVATED = 'uploading_activated',
  DEACTIVATED = 'uploading_deActivated',
  STARTED = 'uploading_started',
  COMPLETED = 'uploading_completed',
  FAILED = 'uploading_failed'
}

export interface FileUploaderInterface extends stringKey<string> {
  type: string;
  title: string;
  icon: string;
}

export interface FileDataType extends stringKey<string | Date> {
  fullName: string;
  size: string;
  fileName: string;
  fileExtension: string;
  date: string | Date;
  time: string;
}
