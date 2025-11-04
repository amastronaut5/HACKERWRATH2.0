import { X, MapPin, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { PhotoData } from "@/types/memory";

interface ImagePreviewProps {
  photo: PhotoData;
  onClose: () => void;
}

export const ImagePreview = ({ photo, onClose }: ImagePreviewProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-background/80 backdrop-blur-xl">
      <Card className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden bg-card/95 backdrop-blur-xl border-border shadow-2xl">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-background/50 hover:bg-background/80"
        >
          <X className="w-5 h-5" />
        </Button>

        <div className="flex flex-col md:flex-row h-full">
          {/* Image */}
          <div className="flex-1 flex items-center justify-center p-6 bg-muted/20">
            <img
              src={photo.url}
              alt="Preview"
              className="max-w-full max-h-[60vh] object-contain rounded-lg shadow-lg"
            />
          </div>

          {/* Metadata */}
          <div className="w-full md:w-80 p-6 space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Photo Details</h3>
              <p className="text-sm text-muted-foreground">
                {photo.id.replace("photo:", "")}
              </p>
            </div>

            <div className="space-y-4">
              {photo.metadata.date && (
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Date</p>
                    <p className="text-sm text-muted-foreground">
                      {photo.metadata.date instanceof Date 
                        ? photo.metadata.date.toLocaleDateString(undefined, {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : photo.metadata.date_bucket || photo.metadata.timestamp}
                    </p>
                  </div>
                </div>
              )}

              {(photo.metadata.location || photo.metadata.location_bucket) && (
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Location</p>
                    <p className="text-sm text-muted-foreground">
                      {photo.metadata.location || photo.metadata.location_bucket}
                      {photo.metadata.lat && photo.metadata.lon && (
                        <span className="block text-xs mt-1">
                          {photo.metadata.lat.toFixed(4)}, {photo.metadata.lon.toFixed(4)}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              )}

              {photo.metadata.faces && photo.metadata.faces.length > 0 && (
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">People</p>
                    <p className="text-sm text-muted-foreground">
                      {photo.metadata.faces.length} {photo.metadata.faces.length === 1 ? "person" : "people"} detected
                      {photo.metadata.person_bucket && photo.metadata.person_bucket !== "no_person" && (
                        <span className="block text-xs mt-1">
                          {photo.metadata.person_bucket.replace(/_/g, ", ")}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              )}

              {photo.metadata.objects && photo.metadata.objects.length > 0 && (
                <div className="pt-4 border-t border-border">
                  <p className="text-sm font-medium mb-2">Detected Objects</p>
                  <div className="flex flex-wrap gap-2">
                    {photo.metadata.objects.slice(0, 5).map((obj, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 rounded bg-muted"
                      >
                        {obj.label} ({(obj.confidence * 100).toFixed(0)}%)
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-border">
                {photo.metadata.width && photo.metadata.height && (
                  <p className="text-sm text-muted-foreground">
                    Dimensions: {photo.metadata.width} × {photo.metadata.height}
                  </p>
                )}
                <p className="text-sm text-muted-foreground mt-1">
                  Cluster: {photo.cluster}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
