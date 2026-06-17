import React, { useEffect, useState } from 'react';
import { LucideIcon, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export type StatCardProps = {
    title: string;
    value: number;
    icon: LucideIcon;
    description?: string;
    trend?: { value: number; isPositive: boolean };
    className?: string;
    iconBg?: string;
    iconColor?: string;
    iconHoverBg?: string;
    accentGradient?: string;
};

export function StatCard({
    title,
    value,
    icon: Icon,
    description,
    trend,
    className,
    iconBg = 'bg-primary/10',
    iconColor = 'text-primary',
    iconHoverBg = 'group-hover:bg-primary',
    accentGradient = 'from-primary/50 to-primary',
}: StatCardProps) {
    const [displayValue, setDisplayValue] = useState(0);

    // Smooth counter animation on mount
    useEffect(() => {
        if (value === 0) return;
        
        const end = value;
        const duration = 1000; // 1 second
        const startTime = performance.now();

        const animate = (currentTime: number) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Ease out quad
            const easeProgress = progress * (2 - progress);
            const currentVal = Math.floor(easeProgress * end);
            
            setDisplayValue(currentVal);

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setDisplayValue(end);
            }
        };

        requestAnimationFrame(animate);
    }, [value]);

    return (
        <Card className={cn(
            'group relative border border-border bg-card rounded-2xl overflow-hidden hover:shadow-md hover:border-primary/20 transition-all duration-300 hover:-translate-y-0.5',
            className
        )}>
            <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                        {title}
                    </span>
                    <div className={cn(
                        'p-2.5 rounded-xl transition-all duration-300 group-hover:text-white group-hover:rotate-6',
                        iconBg,
                        iconColor,
                        iconHoverBg,
                    )}>
                        <Icon className="h-5 w-5" />
                    </div>
                </div>

                <div className="mt-4 space-y-1">
                    <h3 className="text-3xl font-bold tracking-tight text-foreground">
                        {value === 0 ? 0 : displayValue}
                    </h3>
                    
                    {description && (
                        <p className="text-xs text-muted-foreground">
                            {description}
                        </p>
                    )}

                    {trend && (
                        <div className="flex items-center gap-1 mt-1 text-xs">
                            <span className={cn(
                                'flex items-center font-medium',
                                trend.isPositive ? 'text-success' : 'text-destructive'
                            )}>
                                {trend.isPositive ? (
                                    <>
                                        <ArrowUpRight className="h-3 w-3 mr-0.5" />
                                        +{trend.value}%
                                    </>
                                ) : (
                                    <>
                                        <ArrowDownRight className="h-3 w-3 mr-0.5" />
                                        -{trend.value}%
                                    </>
                                )}
                            </span>
                            <span className="text-muted-foreground">dibanding bulan lalu</span>
                        </div>
                    )}
                </div>
            </CardContent>
            
            {/* Smooth glowing accent on hover */}
            <div className={cn(
                'absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left',
                accentGradient,
            )} />
        </Card>
    );
}
