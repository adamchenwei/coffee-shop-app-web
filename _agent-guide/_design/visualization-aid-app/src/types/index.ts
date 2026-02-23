export interface EntityField {
  name: string;
  type: string;
  description: string;
}

export interface Entity {
  id: string;
  name: string;
  type: 'folder' | 'file';
  isRoot?: boolean;
  parentId?: string;
  position: { x: number; y: number };
  fields: EntityField[];
}

export interface Relationship {
  id: string;
  from: string;
  fromField: string | null;
  to: string;
  toField: string | null;
  type: string;
  label: string;
  description: string;
}

export interface FlowStep {
  step: number;
  action: string;
  entity: string;
  field: string | null;
}

export interface VisualLayout {
  viewport: { x: number; y: number; zoom: number };
  nodePositions: Record<string, { x: number; y: number }>;
  edgeStyles: Record<string, unknown>;
  settings: {
    showMiniMap: boolean;
    showControls: boolean;
    snapToGrid: boolean;
    gridSize: number;
    animatedEdges: boolean;
  };
  defaultPositions: Record<string, { x: number; y: number }>;
}

export interface DataDesign {
  entities: Entity[];
  relationships: Relationship[];
  flowSequence: FlowStep[];
  visualLayout: VisualLayout;
  metadata: {
    version: string;
    createdAt: string;
    description: string;
  };
}
