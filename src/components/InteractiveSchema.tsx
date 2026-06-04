import React, { useState } from 'react';
import { Box, Card, CardContent, Typography, Button } from '@mui/material';

interface SchemaElement {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color?: string;
  description?: string;
}

interface SchemaConnection {
  from: string;
  to: string;
  label?: string;
}

interface InteractiveSchemaProps {
  title: string;
  elements: SchemaElement[];
  connections?: SchemaConnection[];
  width?: number;
  height?: number;
}

/**
 * Composant de schéma interactif
 * Permet d'afficher des diagrammes cliquables avec descriptions
 */
const InteractiveSchema: React.FC<InteractiveSchemaProps> = ({
  title,
  elements,
  connections = [],
  width = 600,
  height = 400,
}) => {
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [highlightedConnections, setHighlightedConnections] = useState<string[]>([]);

  const handleElementClick = (elementId: string) => {
    setSelectedElement(elementId);
    
    // Mettre en évidence les connexions liées à cet élément
    const relatedConnections = connections.filter(
      conn => conn.from === elementId || conn.to === elementId
    );
    setHighlightedConnections(relatedConnections.map(conn => `${conn.from}-${conn.to}`));
  };

  const selectedElementData = elements.find(el => el.id === selectedElement);

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
        
        {/* Zone du schéma SVG */}
        <Box 
          sx={{ 
            border: '1px solid #e0e0e0', 
            borderRadius: 1, 
            mb: 2,
            backgroundColor: '#fafafa'
          }}
        >
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            style={{ width: '100%', height: 'auto' }}
          >
            {/* Rendu des connexions */}
            {connections.map((conn, index) => {
              const fromElement = elements.find(el => el.id === conn.from);
              const toElement = elements.find(el => el.id === conn.to);
              
              if (!fromElement || !toElement) return null;
              
              const isHighlighted = highlightedConnections.includes(`${conn.from}-${conn.to}`);
              
              return (
                <g key={index}>
                  <line
                    x1={fromElement.x + fromElement.width / 2}
                    y1={fromElement.y + fromElement.height / 2}
                    x2={toElement.x + toElement.width / 2}
                    y2={toElement.y + toElement.height / 2}
                    stroke={isHighlighted ? '#1976d2' : '#999'}
                    strokeWidth={isHighlighted ? 3 : 2}
                    markerEnd="url(#arrowhead)"
                  />
                  {conn.label && (
                    <text
                      x={(fromElement.x + fromElement.width / 2 + toElement.x + toElement.width / 2) / 2}
                      y={(fromElement.y + fromElement.height / 2 + toElement.y + toElement.height / 2) / 2 - 5}
                      textAnchor="middle"
                      fontSize="12"
                      fill="#666"
                    >
                      {conn.label}
                    </text>
                  )}
                </g>
              );
            })}
            
            {/* Définition de la flèche pour les connexions */}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon
                  points="0 0, 10 3.5, 0 7"
                  fill="#999"
                />
              </marker>
            </defs>
            
            {/* Rendu des éléments */}
            {elements.map((element) => (
              <g
                key={element.id}
                onClick={() => handleElementClick(element.id)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={element.x}
                  y={element.y}
                  width={element.width}
                  height={element.height}
                  fill={element.color || '#e3f2fd'}
                  stroke={selectedElement === element.id ? '#1976d2' : '#90caf9'}
                  strokeWidth={selectedElement === element.id ? 3 : 1}
                  rx="4"
                  ry="4"
                />
                <text
                  x={element.x + element.width / 2}
                  y={element.y + element.height / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="12"
                  fontWeight={selectedElement === element.id ? 'bold' : 'normal'}
                  fill="#333"
                >
                  {element.label}
                </text>
              </g>
            ))}
          </svg>
        </Box>

        {/* Affichage des informations sur l'élément sélectionné */}
        {selectedElementData && selectedElementData.description && (
          <Box sx={{ mt: 2, p: 2, backgroundColor: 'primary.light', borderRadius: 1 }}>
            <Typography variant="subtitle2" color="white" gutterBottom>
              {selectedElementData.label}
            </Typography>
            <Typography variant="body2" color="white">
              {selectedElementData.description}
            </Typography>
          </Box>
        )}

        {/* Instructions */}
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            💡 Cliquez sur les éléments du schéma pour obtenir des informations détaillées
          </Typography>
        </Box>

        {/* Bouton de reset */}
        {selectedElement && (
          <Button
            variant="outlined"
            size="small"
            onClick={() => {
              setSelectedElement(null);
              setHighlightedConnections([]);
            }}
            sx={{ mt: 2 }}
          >
            Désélectionner
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default InteractiveSchema;