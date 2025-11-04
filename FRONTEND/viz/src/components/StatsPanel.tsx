import { Image, MapPin, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { PhotoData } from "@/types/memory";

interface StatsPanelProps {
  photos: PhotoData[];
}

export const StatsPanel = ({ photos }: StatsPanelProps) => {
  const uniqueLocations = new Set(photos.map((p) => p.metadata.location)).size;
  const totalPeople = photos.reduce((acc, p) => acc + (p.metadata.people || 0), 0);
  const clusters = new Set(photos.map((p) => p.cluster)).size;

  return (
    <Card className="bg-card/80 backdrop-blur-xl border-border p-4 space-y-3 shadow-lg min-w-[200px]">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Image className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="text-2xl font-bold">{photos.length}</p>
          <p className="text-xs text-muted-foreground">Photos</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
          <MapPin className="w-5 h-5 text-secondary" />
        </div>
        <div>
          <p className="text-2xl font-bold">{clusters}</p>
          <p className="text-xs text-muted-foreground">Clusters</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
          <MapPin className="w-5 h-5 text-accent" />
        </div>
        <div>
          <p className="text-2xl font-bold">{uniqueLocations}</p>
          <p className="text-xs text-muted-foreground">Locations</p>
        </div>
      </div>
    </Card>
  );
};
