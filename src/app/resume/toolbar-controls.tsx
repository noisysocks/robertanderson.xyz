"use client";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Printer } from "lucide-react";

export function ToolbarControls() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            aria-label="Print"
            className="ml-auto"
            variant="outline"
            size="icon"
            onClick={() => window.print()}
          >
            <Printer />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Print</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
