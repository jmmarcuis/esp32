"use client"
import { useState } from 'react';
import { Search, Menu, Book, Code, Zap, Shield, ChevronRight, FileText, Terminal, Globe } from 'lucide-react';

export default function DocumentationPage() {
  const [activeSection, setActiveSection] = useState('introduction');

  const sections = [
    { id: 'introduction', title: 'Introduction', icon: Book },
    { id: 'getting-started', title: 'Getting Started', icon: Zap },
    { id: 'components', title: 'Components', icon: Code },
    { id: 'api', title: 'API Reference', icon: Terminal },
    { id: 'deployment', title: 'Deployment', icon: Globe },
    { id: 'security', title: 'Security', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center px-4">
          <button className="mr-4 lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
          <div className="mr-4 flex items-center space-x-2">
            <FileText className="h-6 w-6" />
            <span className="font-bold">Docs</span>
          </div>
          <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="w-full flex-1 md:w-auto md:flex-none">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                  placeholder="Search documentation..."
                  className="h-9 w-full rounded-md border border-input bg-transparent pl-8 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 px-4 py-6">
        {/* Sidebar */}
        <aside className="fixed top-14 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 overflow-y-auto border-r md:sticky md:block">
          <div className="py-6 pr-6 lg:py-8">
            <nav className="space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground ${
                      activeSection === section.id
                        ? 'bg-accent text-accent-foreground font-medium'
                        : 'text-muted-foreground'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {section.title}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="relative py-6 lg:gap-10 lg:py-8">
          <div className="mx-auto w-full min-w-0">
            {/* Breadcrumb */}
            <div className="mb-4 flex items-center space-x-1 text-sm text-muted-foreground">
              <span>Documentation</span>
              <ChevronRight className="h-4 w-4" />
              <span className="text-foreground">
                {sections.find(s => s.id === activeSection)?.title}
              </span>
            </div>

            {/* Content Area */}
            <div className="space-y-6">
              <div>
                <h1 className="scroll-m-20 text-4xl font-bold tracking-tight">
                  {sections.find(s => s.id === activeSection)?.title}
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                  Comprehensive guide to get you started with our platform
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-lg border bg-card p-6">
                  <h2 className="text-2xl font-semibold mb-3">Overview</h2>
                  <p className="text-muted-foreground leading-7">
                    This section provides detailed information about the {sections.find(s => s.id === activeSection)?.title.toLowerCase()}. 
                    Learn how to implement features, best practices, and common patterns used in production applications.
                  </p>
                </div>

                <div className="rounded-lg border bg-card p-6">
                  <h2 className="text-2xl font-semibold mb-3">Quick Start</h2>
                  <div className="space-y-3">
                    <p className="text-muted-foreground">Follow these steps to begin:</p>
                    <div className="rounded-md bg-muted p-4 font-mono text-sm">
                      <code>npm install @your-package/core</code>
                    </div>
                    <p className="text-muted-foreground">
                      Import the necessary components and configure your application according to your needs.
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border bg-card p-6">
                  <h2 className="text-2xl font-semibold mb-3">Key Features</h2>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <ChevronRight className="h-5 w-5 mt-0.5 text-primary" />
                      <span>Easy to use API with comprehensive TypeScript support</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="h-5 w-5 mt-0.5 text-primary" />
                      <span>Built-in accessibility features following WCAG guidelines</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="h-5 w-5 mt-0.5 text-primary" />
                      <span>Highly customizable with theme support</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ChevronRight className="h-5 w-5 mt-0.5 text-primary" />
                      <span>Production-ready with extensive testing</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-lg border-l-4 border-primary bg-card p-6">
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-1">Note</h3>
                      <p className="text-sm text-muted-foreground">
                        Make sure to check the latest version and compatibility requirements before integrating into your project.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-6 border-t">
                <button className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  <ChevronRight className="h-4 w-4 rotate-180" />
                  Previous
                </button>
                <button className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}