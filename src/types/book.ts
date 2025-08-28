export interface ImageLinks {
  smallThumbnail?: string;
  thumbnail?: string;
}

export interface VolumeInfo {
  title: string;
  authors?: string[];
  description?: string;
  publishedDate?: string;
  imageLinks?: ImageLinks;
}

export interface GoogleVolume {
  id: string;
  volumeInfo: VolumeInfo;
}
