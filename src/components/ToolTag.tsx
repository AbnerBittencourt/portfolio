import { areas } from "../content";
import type { Tool } from "../content";
import { useEnhanced } from "../use-enhanced";

interface ToolTagProps {
  tool: Tool;
  area: string;
  onArea: (index: number) => void;
}

export function ToolTag({ tool, area, onArea }: ToolTagProps) {
  const enhanced = useEnhanced();
  const toolAreas = tool.areas;
  if (!toolAreas) return <span className="tool tool-plain">{tool.name}</span>;

  const selected = toolAreas.includes(area);
  return (
    <button
      type="button"
      className="tool"
      disabled={!enhanced}
      aria-pressed={enhanced ? selected : undefined}
      onClick={() => {
        if (!selected) onArea(areas.items.findIndex((item) => toolAreas.includes(item.id)));
      }}
    >
      {tool.name}
    </button>
  );
}
