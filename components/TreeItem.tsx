
import React, { useState } from 'react';
import { OsintNode } from '../types';
import { ChevronRight, ChevronDown, ExternalLinkIcon } from './Icons';

interface TreeItemProps {
  node: OsintNode;
  level: number;
  onSelect: (node: OsintNode) => void;
  selectedId?: string;
}

const TreeItem: React.FC<TreeItemProps> = ({ node, level, onSelect, selectedId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = node.children && node.children.length > 0;
  const isSelected = selectedId === node.id;

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasChildren) {
      setIsOpen(!isOpen);
    }
    onSelect(node);
  };

  return (
    <div className="select-none">
      <div
        onClick={handleToggle}
        className={`flex items-center gap-2 py-1.5 px-3 rounded-lg cursor-pointer transition-colors ${
          isSelected ? 'bg-indigo-600/30 text-indigo-300' : 'hover:bg-gray-800'
        }`}
        style={{ paddingLeft: `${level * 1.5 + 0.75}rem` }}
      >
        <span className="flex-shrink-0 w-4 h-4 flex items-center justify-center">
          {hasChildren ? (
            isOpen ? <ChevronDown /> : <ChevronRight />
          ) : (
            <div className="w-1.5 h-1.5 rounded-full bg-gray-600"></div>
          )}
        </span>
        <span className={`text-sm ${hasChildren ? 'font-medium' : 'font-normal'}`}>
          {node.name}
        </span>
        {node.url && (
          <a
            href={node.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto p-1 hover:text-white text-gray-500"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLinkIcon className="w-3 h-3" />
          </a>
        )}
      </div>

      {hasChildren && isOpen && (
        <div className="mt-1">
          {node.children!.map((child) => (
            <TreeItem
              key={child.id}
              node={child}
              level={level + 1}
              onSelect={onSelect}
              selectedId={selectedId}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeItem;
