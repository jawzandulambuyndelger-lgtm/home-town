import type { BlockId } from '../../data/projectData';

export type LightingMode = 'day' | 'night';

export type ViewerStep = 'township' | 'building' | 'floor';

export type CameraPresetId =
  | 'overview'
  | 'gate'
  | 'parking'
  | 'playground'
  | 'green'
  | 'blockA'
  | 'blockB';

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  description: string;
  position: [number, number, number];
  target: [number, number, number];
}

/**
 * Албан ёсны GLB/GLTF 3D модель нийлүүлэгдэх үед холбоход бэлэн бүтэц.
 */
export interface OfficialModelConfig {
  glbUrl?: string;
  sourceNote: string;
}

export interface TownshipViewerProps {
  selectedBlock: BlockId;
  onSelectBlock: (block: BlockId) => void;
  selectedFloor: number;
  onSelectFloor: (floor: number) => void;
  activeStep: ViewerStep;
  onChangeStep: (step: ViewerStep) => void;
}

export const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'overview',
    label: 'Ерөнхий харагдац',
    description: 'Хоёр блок, зам, зогсоол ба ногоон бүсийн бүтэн төлөвлөлт',
    position: [-54, 44, 52],
    target: [0, 12, 0],
  },
  {
    id: 'gate',
    label: 'Гол орц ба хаалга',
    description: 'LED гэрэлтүүлэгтэй HT төв орц болон автомат хаалт',
    position: [-2, 11, -48],
    target: [1, 7, -14],
  },
  {
    id: 'parking',
    label: 'Авто зогсоол',
    description: 'Дотоод ил зогсоол, тусгай хэрэгцээт зогсоол ба дулаан зогсоолын орц',
    position: [26, 22, -26],
    target: [5, 2, -10],
  },
  {
    id: 'playground',
    label: 'Хүүхдийн тоглоомын талбай',
    description: 'Хашаагаар тусгаарлагдсан тоглоомын талбай, элсний хэсэг ба дасгалын талбай',
    position: [-14, 15, 24],
    target: [0, 2, 7],
  },
  {
    id: 'green',
    label: 'Ногоон байгууламж',
    description: 'Амрах ногоон зүлэг, явган хүний зам болон суурь террасын сүүдрэвч',
    position: [-34, 20, 34],
    target: [-10, 4, 10],
  },
  {
    id: 'blockA',
    label: 'A блок',
    description: '96 айл · 16 давхар · 2 давхар суурьтай',
    position: [-46, 28, 20],
    target: [-13.5, 21, -10],
  },
  {
    id: 'blockB',
    label: 'B блок',
    description: '106 айл · 16 давхар · Дотоод цэцэрлэгт хүрээлэн талд',
    position: [46, 28, 36],
    target: [13.5, 21, 12],
  },
];

export const EXTERIOR_ZONE_PRESETS: CameraPresetId[] = [
  'overview',
  'gate',
  'parking',
  'playground',
  'green',
];

export const MODEL_CONFIG: OfficialModelConfig = {
  glbUrl: undefined,
  sourceNote:
    '3D хотхон болон давхрын төлөвлөлт нь өгөгдсөн архитектур рендер болон Түлхүүр байгуулалт дээр тулгуурлан сэргээн бүтээгдсэн. Албан ёсны GLB/BIM модель нэмэгдэхэд шууд солигдоно.',
};
