import type { ReactNode } from "react";

export function InterfaceToolbar({ children }: { children: ReactNode }) {
  return (
    <header className="fixed inset-x-0 top-0 z-10 flex gap-1 border-b bg-background/75 p-4 backdrop-blur lg:pointer-events-none lg:border-none lg:bg-transparent lg:backdrop-blur-none print:hidden [&_*]:pointer-events-auto">
      {children}
    </header>
  );
}

export function InterfaceContent({ children }: { children: ReactNode }) {
  return (
    <main className="screen:absolute screen:inset-x-0 screen:mt-[57px] screen:lg:mt-0">
      {children}
    </main>
  );
}
