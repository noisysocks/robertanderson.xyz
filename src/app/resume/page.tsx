import { InterfaceContent, InterfaceToolbar } from "./interface";
import { Resume } from "./resume";
import { ToolbarControls } from "./toolbar-controls";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Robert Anderson · Resume",
};

export default function ResumePage() {
  return (
    <div>
      <InterfaceToolbar>
        <ToolbarControls />
      </InterfaceToolbar>
      <InterfaceContent>
        <Resume />
      </InterfaceContent>
    </div>
  );
}
