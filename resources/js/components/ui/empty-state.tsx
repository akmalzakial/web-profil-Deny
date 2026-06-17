import React from 'react';
import { LucideIcon, FolderOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type EmptyStateProps = {
    icon?: LucideIcon;
    title: string;
    description?: string;
    action?: { label: string; onClick: () => void };
};

export function EmptyState({
    icon: Icon = FolderOpen,
    title,
    description,
    action,
}: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center p-8 text-center border border-dashed border-border rounded-2xl bg-card/30">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-muted-foreground mb-4">
                <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-base font-semibold text-foreground mb-1">{title}</h3>
            {description && (
                <p className="text-sm text-muted-foreground max-w-sm mb-6">
                    {description}
                </p>
            )}
            {action && (
                <Button 
                    type="button" 
                    onClick={action.onClick}
                    className="rounded-lg"
                >
                    {action.label}
                </Button>
            )}
        </div>
    );
}
