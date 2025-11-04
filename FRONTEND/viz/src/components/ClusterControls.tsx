import { MapPin, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ClusterType } from "@/types/memory";

interface ClusterControlsProps {
  clusterType: ClusterType;
  onClusterTypeChange: (type: ClusterType) => void;
}

export const ClusterControls = ({
  clusterType,
  onClusterTypeChange,
}: ClusterControlsProps) => {
  const controls: { type: ClusterType; icon: typeof MapPin; label: string }[] = [
    { type: "location", icon: MapPin, label: "Location" },
    { type: "people", icon: Users, label: "People" },
    { type: "date", icon: Calendar, label: "Date" },
  ];

  return (
    <div className="flex items-center gap-2 bg-card/80 backdrop-blur-xl border border-border rounded-full p-2 shadow-lg">
      {controls.map(({ type, icon: Icon, label }) => (
        <Button
          key={type}
          variant={clusterType === type ? "default" : "ghost"}
          size="sm"
          onClick={() => onClusterTypeChange(type)}
          className={`rounded-full transition-all ${
            clusterType === type
              ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(0,212,255,0.3)]"
              : "hover:bg-muted"
          }`}
        >
          <Icon className="w-4 h-4 mr-2" />
          {label}
        </Button>
      ))}
    </div>
  );
};
