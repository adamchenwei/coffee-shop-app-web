'use client';

import React, { useCallback, useMemo, useState } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType,
  NodeProps,
  Handle,
  Position,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { DataDesign, Entity, Relationship } from '@/types';
import { Folder, FileText, Play, RotateCcw } from 'lucide-react';

interface EntityNodeData {
  entity: Entity;
  onEdit: (entity: Entity) => void;
}

const EntityNode: React.FC<NodeProps<EntityNodeData>> = ({ data }) => {
  const { entity, onEdit } = data;
  const isRoot = entity.isRoot;

  const getFieldColor = (type: string) => {
    const colors: Record<string, string> = {
      'entry-point': 'bg-green-100 text-green-800',
      'core-workflow': 'bg-purple-100 text-purple-800',
      'workflow': 'bg-blue-100 text-blue-800',
      'state': 'bg-yellow-100 text-yellow-800',
      'input': 'bg-orange-100 text-orange-800',
      'config': 'bg-gray-100 text-gray-800',
      'secrets': 'bg-red-100 text-red-800',
      'tooling-context': 'bg-indigo-100 text-indigo-800',
      'auth-config': 'bg-pink-100 text-pink-800',
      'documentation': 'bg-cyan-100 text-cyan-800',
      'utility': 'bg-teal-100 text-teal-800',
      'detail-doc': 'bg-slate-100 text-slate-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div
      className={`rounded-lg shadow-lg border-2 min-w-[220px] ${
        isRoot ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-white'
      }`}
    >
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
      <Handle type="target" position={Position.Left} className="w-3 h-3" />
      <Handle type="source" position={Position.Right} className="w-3 h-3" />

      <div
        className={`px-3 py-2 rounded-t-lg flex items-center gap-2 cursor-pointer ${
          isRoot ? 'bg-blue-500 text-white' : 'bg-gray-700 text-white'
        }`}
        onClick={() => onEdit(entity)}
      >
        <Folder size={16} />
        <span className="font-semibold text-sm">{entity.name}</span>
      </div>

      {entity.fields.length > 0 && (
        <div className="p-2 space-y-1">
          {entity.fields.map((field, idx) => (
            <div
              key={idx}
              className={`px-2 py-1 rounded text-xs flex items-center gap-1 ${getFieldColor(field.type)}`}
              title={field.description}
            >
              <FileText size={12} />
              <span className="truncate">{field.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const nodeTypes = {
  entity: EntityNode,
};

interface ERDDiagramProps {
  data: DataDesign;
  onDataChange: (data: DataDesign) => void;
}

const ERDDiagram: React.FC<ERDDiagramProps> = ({ data, onDataChange }) => {
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(null);
  const [selectedRelationship, setSelectedRelationship] = useState<Relationship | null>(null);
  const [showFlowSequence, setShowFlowSequence] = useState(false);

  const handleEntityEdit = useCallback((entity: Entity) => {
    setSelectedEntity(entity);
    setSelectedRelationship(null);
  }, []);

  const initialNodes: Node[] = useMemo(
    () =>
      data.entities.map((entity) => ({
        id: entity.id,
        type: 'entity',
        position: entity.position,
        data: { entity, onEdit: handleEntityEdit },
        draggable: true,
      })),
    [data.entities, handleEntityEdit]
  );

  const getEdgeColor = (type: string) => {
    const colors: Record<string, string> = {
      'redirects-to': '#22c55e',
      reads: '#3b82f6',
      writes: '#f59e0b',
      references: '#8b5cf6',
      triggers: '#ef4444',
      'archives-to': '#6366f1',
      clears: '#f97316',
      updates: '#14b8a6',
      contains: '#0ea5e9',
    };
    return colors[type] || '#64748b';
  };

  const initialEdges: Edge[] = useMemo(
    () =>
      data.relationships.map((rel) => {
        const isSelected = selectedRelationship?.id === rel.id;
        const edgeColor = getEdgeColor(rel.type);
        
        return {
          id: rel.id,
          source: rel.from,
          target: rel.to,
          label: rel.label,
          type: 'smoothstep',
          animated: rel.type === 'redirects-to' || rel.type === 'triggers',
          style: {
            stroke: edgeColor,
            strokeWidth: isSelected ? 4 : 2,
            filter: isSelected ? `drop-shadow(0 0 8px ${edgeColor}) drop-shadow(0 0 12px ${edgeColor})` : 'none',
            opacity: selectedRelationship && !isSelected ? 0.3 : 1,
          },
          labelStyle: {
            fontSize: isSelected ? 12 : 10,
            fontWeight: isSelected ? 700 : 500,
            fill: isSelected ? edgeColor : '#333',
            filter: isSelected ? `drop-shadow(0 0 4px ${edgeColor})` : 'none',
          },
          labelBgStyle: {
            fill: isSelected ? '#fff' : '#fff',
            fillOpacity: isSelected ? 1 : 0.9,
            stroke: isSelected ? edgeColor : 'none',
            strokeWidth: isSelected ? 2 : 0,
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: edgeColor,
          },
        };
      }),
    [data.relationships, selectedRelationship]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update edges when selection changes
  React.useEffect(() => {
    setEdges(initialEdges);
  }, [initialEdges, setEdges]);

  const onNodeDragStop = useCallback(
    (_: React.MouseEvent, node: Node) => {
      const updatedEntities = data.entities.map((entity) =>
        entity.id === node.id ? { ...entity, position: node.position } : entity
      );
      onDataChange({ ...data, entities: updatedEntities });
    },
    [data, onDataChange]
  );

  const handleEdgeClick = useCallback(
    (_: React.MouseEvent, edge: Edge) => {
      const rel = data.relationships.find((r) => r.id === edge.id);
      if (rel) {
        setSelectedRelationship(rel);
        setSelectedEntity(null);
      }
    },
    [data.relationships]
  );

  const updateEntity = useCallback(
    (updatedEntity: Entity) => {
      const updatedEntities = data.entities.map((e) =>
        e.id === updatedEntity.id ? updatedEntity : e
      );
      onDataChange({ ...data, entities: updatedEntities });
      setSelectedEntity(updatedEntity);
    },
    [data, onDataChange]
  );

  const updateRelationship = useCallback(
    (updatedRel: Relationship) => {
      const updatedRelationships = data.relationships.map((r) =>
        r.id === updatedRel.id ? updatedRel : r
      );
      onDataChange({ ...data, relationships: updatedRelationships });
      setSelectedRelationship(updatedRel);
    },
    [data, onDataChange]
  );

  const addEntity = useCallback(() => {
    const newEntity: Entity = {
      id: `entity-${Date.now()}`,
      name: 'New Entity',
      type: 'folder',
      position: { x: 100, y: 100 },
      fields: [],
    };
    onDataChange({ ...data, entities: [...data.entities, newEntity] });
  }, [data, onDataChange]);

  const deleteEntity = useCallback(
    (entityId: string) => {
      const updatedEntities = data.entities.filter((e) => e.id !== entityId);
      const updatedRelationships = data.relationships.filter(
        (r) => r.from !== entityId && r.to !== entityId
      );
      onDataChange({
        ...data,
        entities: updatedEntities,
        relationships: updatedRelationships,
      });
      setSelectedEntity(null);
    },
    [data, onDataChange]
  );

  const addRelationship = useCallback(() => {
    if (data.entities.length < 2) return;
    const newRel: Relationship = {
      id: `rel-${Date.now()}`,
      from: data.entities[0].id,
      fromField: null,
      to: data.entities[1].id,
      toField: null,
      type: 'references',
      label: 'New Relationship',
      description: 'New relationship description',
    };
    onDataChange({ ...data, relationships: [...data.relationships, newRel] });
  }, [data, onDataChange]);

  const deleteRelationship = useCallback(
    (relId: string) => {
      const updatedRelationships = data.relationships.filter((r) => r.id !== relId);
      onDataChange({ ...data, relationships: updatedRelationships });
      setSelectedRelationship(null);
    },
    [data, onDataChange]
  );

  const resetLayout = useCallback(() => {
    if (!data.visualLayout?.defaultPositions) return;
    
    const defaultPositions = data.visualLayout.defaultPositions;
    const updatedEntities = data.entities.map((entity) => {
      const defaultPos = defaultPositions[entity.id];
      if (defaultPos) {
        return { ...entity, position: defaultPos };
      }
      return entity;
    });
    
    onDataChange({ ...data, entities: updatedEntities });
    
    // Update nodes in the diagram
    setNodes((nds) =>
      nds.map((node) => {
        const defaultPos = defaultPositions[node.id];
        if (defaultPos) {
          return { ...node, position: defaultPos };
        }
        return node;
      })
    );
  }, [data, onDataChange, setNodes]);

  return (
    <div className="flex h-screen">
      <div className="flex-1 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeDragStop={onNodeDragStop}
          onEdgeClick={handleEdgeClick}
          nodeTypes={nodeTypes}
          fitView
          minZoom={0.3}
          maxZoom={2}
        >
          <Background color="#e2e8f0" gap={20} />
          <Controls />
          <MiniMap
            nodeColor={(node) => (node.data?.entity?.isRoot ? '#3b82f6' : '#64748b')}
            maskColor="rgba(0,0,0,0.1)"
          />
        </ReactFlow>

        <div className="absolute top-4 left-4 flex gap-2">
          <button
            onClick={addEntity}
            className="px-3 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 text-sm font-medium"
          >
            + Add Entity
          </button>
          <button
            onClick={addRelationship}
            className="px-3 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 text-sm font-medium"
          >
            + Add Relationship
          </button>
          <button
            onClick={() => setShowFlowSequence(!showFlowSequence)}
            className={`px-3 py-2 rounded-lg shadow text-sm font-medium flex items-center gap-1 ${
              showFlowSequence ? 'bg-purple-500 text-white' : 'bg-white text-purple-500 border border-purple-500'
            }`}
          >
            <Play size={14} />
            Flow Sequence
          </button>
          <button
            onClick={resetLayout}
            className="px-3 py-2 bg-gray-500 text-white rounded-lg shadow hover:bg-gray-600 text-sm font-medium flex items-center gap-1"
            title="Reset to default tower layout"
          >
            <RotateCcw size={14} />
            Reset Layout
          </button>
        </div>
      </div>

      <div className="w-80 bg-gray-50 border-l border-gray-200 p-4 overflow-y-auto">
        <h2 className="text-lg font-bold mb-4">Properties</h2>

        {showFlowSequence && (
          <div className="mb-6 bg-purple-50 p-3 rounded-lg">
            <h3 className="font-semibold text-purple-800 mb-2 flex items-center gap-1">
              <Play size={14} /> Agent Flow Sequence
            </h3>
            <div className="space-y-2">
              {data.flowSequence.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs">
                  <span className="bg-purple-500 text-white rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                    {step.step}
                  </span>
                  <div>
                    <p className="font-medium">{step.action}</p>
                    <p className="text-gray-500">
                      {step.entity}
                      {step.field && ` → ${step.field}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedEntity && (
          <div className="space-y-4">
            <h3 className="font-semibold">Entity: {selectedEntity.name}</h3>

            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                value={selectedEntity.name}
                onChange={(e) => updateEntity({ ...selectedEntity, name: e.target.value })}
                className="w-full px-2 py-1 border rounded text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Type</label>
              <select
                value={selectedEntity.type}
                onChange={(e) =>
                  updateEntity({ ...selectedEntity, type: e.target.value as 'folder' | 'file' })
                }
                className="w-full px-2 py-1 border rounded text-sm"
              >
                <option value="folder">Folder</option>
                <option value="file">File</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Parent</label>
              <select
                value={selectedEntity.parentId || ''}
                onChange={(e) =>
                  updateEntity({ ...selectedEntity, parentId: e.target.value || undefined })
                }
                className="w-full px-2 py-1 border rounded text-sm"
              >
                <option value="">None (Root)</option>
                {data.entities
                  .filter((e) => e.id !== selectedEntity.id)
                  .map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.name}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Fields ({selectedEntity.fields.length})</label>
              {selectedEntity.fields.map((field, idx) => (
                <div key={idx} className="bg-white p-2 rounded border mb-2 text-xs">
                  <input
                    type="text"
                    value={field.name}
                    onChange={(e) => {
                      const updatedFields = [...selectedEntity.fields];
                      updatedFields[idx] = { ...field, name: e.target.value };
                      updateEntity({ ...selectedEntity, fields: updatedFields });
                    }}
                    className="w-full px-1 py-0.5 border rounded mb-1"
                    placeholder="Field name"
                  />
                  <input
                    type="text"
                    value={field.type}
                    onChange={(e) => {
                      const updatedFields = [...selectedEntity.fields];
                      updatedFields[idx] = { ...field, type: e.target.value };
                      updateEntity({ ...selectedEntity, fields: updatedFields });
                    }}
                    className="w-full px-1 py-0.5 border rounded mb-1"
                    placeholder="Field type"
                  />
                  <button
                    onClick={() => {
                      const updatedFields = selectedEntity.fields.filter((_, i) => i !== idx);
                      updateEntity({ ...selectedEntity, fields: updatedFields });
                    }}
                    className="text-red-500 text-xs"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                onClick={() => {
                  updateEntity({
                    ...selectedEntity,
                    fields: [...selectedEntity.fields, { name: 'new-field.md', type: 'file', description: '' }],
                  });
                }}
                className="text-blue-500 text-xs"
              >
                + Add Field
              </button>
            </div>

            <button
              onClick={() => deleteEntity(selectedEntity.id)}
              className="w-full px-3 py-2 bg-red-500 text-white rounded text-sm"
            >
              Delete Entity
            </button>
          </div>
        )}

        {selectedRelationship && (
          <div className="space-y-4">
            <h3 className="font-semibold">Relationship</h3>

            <div>
              <label className="block text-sm font-medium mb-1">Label</label>
              <input
                type="text"
                value={selectedRelationship.label}
                onChange={(e) => updateRelationship({ ...selectedRelationship, label: e.target.value })}
                className="w-full px-2 py-1 border rounded text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Type</label>
              <select
                value={selectedRelationship.type}
                onChange={(e) => updateRelationship({ ...selectedRelationship, type: e.target.value })}
                className="w-full px-2 py-1 border rounded text-sm"
              >
                <option value="redirects-to">Redirects To</option>
                <option value="reads">Reads</option>
                <option value="writes">Writes</option>
                <option value="references">References</option>
                <option value="triggers">Triggers</option>
                <option value="archives-to">Archives To</option>
                <option value="clears">Clears</option>
                <option value="updates">Updates</option>
                <option value="contains">Contains</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">From Entity</label>
              <select
                value={selectedRelationship.from}
                onChange={(e) => updateRelationship({ ...selectedRelationship, from: e.target.value })}
                className="w-full px-2 py-1 border rounded text-sm"
              >
                {data.entities.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">To Entity</label>
              <select
                value={selectedRelationship.to}
                onChange={(e) => updateRelationship({ ...selectedRelationship, to: e.target.value })}
                className="w-full px-2 py-1 border rounded text-sm"
              >
                {data.entities.map((e) => (
                  <option key={e.id} value={e.id}>
                    {e.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                value={selectedRelationship.description}
                onChange={(e) => updateRelationship({ ...selectedRelationship, description: e.target.value })}
                className="w-full px-2 py-1 border rounded text-sm"
                rows={3}
              />
            </div>

            <button
              onClick={() => deleteRelationship(selectedRelationship.id)}
              className="w-full px-3 py-2 bg-red-500 text-white rounded text-sm"
            >
              Delete Relationship
            </button>
          </div>
        )}

        {!selectedEntity && !selectedRelationship && !showFlowSequence && (
          <p className="text-gray-500 text-sm">
            Click on an entity or relationship to edit its properties.
          </p>
        )}

        <div className="mt-6 pt-4 border-t">
          <h3 className="font-semibold mb-2">Legend</h3>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-green-500"></div>
              <span>Redirects To</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-blue-500"></div>
              <span>Reads</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-yellow-500"></div>
              <span>Writes</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-purple-500"></div>
              <span>References</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-red-500"></div>
              <span>Triggers</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-indigo-500"></div>
              <span>Archives To</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-sky-500"></div>
              <span>Contains</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-orange-500"></div>
              <span>Clears</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ERDDiagram;
