import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { toast } from "sonner";

export function showSuccess(message: string, description?: string) {
  toast.success(message, {
    description,
    icon: <CheckCircle2 className="h-4 w-4" />,
    duration: 4000,
  });
}

export function showError(message: string, description?: string) {
  toast.error(message, {
    description,
    icon: <AlertCircle className="h-4 w-4" />,
    duration: 5000,
  });
}

export function showInfo(message: string, description?: string) {
  toast.info(message, {
    description,
    icon: <Info className="h-4 w-4" />,
    duration: 4000,
  });
}
