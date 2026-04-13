import { ReactNode } from "react";

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function PageLayout({ title, subtitle, children }: PageLayoutProps) {
  return (
    <div className="min-h-screen pt-20 pb-10 px-4 page-enter">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
            {title}
          </h1>
          {subtitle && <p className="text-muted-foreground text-base">{subtitle}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}
