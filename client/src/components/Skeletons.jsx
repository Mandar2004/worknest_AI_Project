import React from 'react';

// Base skeleton with shimmer animation
const SkeletonBase = ({ className = '' }) => (
    <div className={`bg-slate-200 rounded animate-pulse ${className}`} />
);

// Card skeleton
export const CardSkeleton = () => (
    <div className="card p-6">
        <div className="flex items-center gap-4 mb-4">
            <SkeletonBase className="w-12 h-12 rounded-xl" />
            <div className="flex-1">
                <SkeletonBase className="h-4 w-24 mb-2" />
                <SkeletonBase className="h-3 w-16" />
            </div>
        </div>
        <SkeletonBase className="h-8 w-20 mb-2" />
        <SkeletonBase className="h-3 w-32" />
    </div>
);

// Table row skeleton
export const TableRowSkeleton = () => (
    <tr className="border-b border-slate-100">
        <td className="py-4 px-3"><SkeletonBase className="h-4 w-20" /></td>
        <td className="py-4 px-3"><SkeletonBase className="h-4 w-32" /></td>
        <td className="py-4 px-3"><SkeletonBase className="h-4 w-24" /></td>
        <td className="py-4 px-3"><SkeletonBase className="h-4 w-16" /></td>
        <td className="py-4 px-3"><SkeletonBase className="h-6 w-20 rounded-full" /></td>
    </tr>
);

// Product card skeleton
export const ProductCardSkeleton = () => (
    <div className="card overflow-hidden">
        <SkeletonBase className="h-40 w-full rounded-none" />
        <div className="p-4">
            <SkeletonBase className="h-5 w-3/4 mb-2" />
            <SkeletonBase className="h-4 w-1/2 mb-4" />
            <div className="flex items-center justify-between">
                <SkeletonBase className="h-6 w-20" />
                <SkeletonBase className="h-8 w-24 rounded-lg" />
            </div>
        </div>
    </div>
);

// List item skeleton
export const ListItemSkeleton = () => (
    <div className="flex items-center gap-4 p-4">
        <SkeletonBase className="w-10 h-10 rounded-full" />
        <div className="flex-1">
            <SkeletonBase className="h-4 w-48 mb-2" />
            <SkeletonBase className="h-3 w-32" />
        </div>
        <SkeletonBase className="h-4 w-16" />
    </div>
);

// Stats card skeleton
export const StatsSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card p-6">
                <div className="flex items-center justify-between mb-4">
                    <SkeletonBase className="w-12 h-12 rounded-xl" />
                    <SkeletonBase className="w-12 h-4" />
                </div>
                <SkeletonBase className="h-8 w-20 mb-2" />
                <SkeletonBase className="h-4 w-24" />
            </div>
        ))}
    </div>
);

// Profile skeleton
export const ProfileSkeleton = () => (
    <div className="card p-8">
        <div className="flex items-start gap-6">
            <SkeletonBase className="w-24 h-24 rounded-full" />
            <div className="flex-1">
                <SkeletonBase className="h-6 w-48 mb-2" />
                <SkeletonBase className="h-4 w-32 mb-4" />
                <SkeletonBase className="h-3 w-full max-w-md" />
            </div>
        </div>
    </div>
);

// Dashboard skeleton
export const DashboardSkeleton = () => (
    <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
            <div>
                <SkeletonBase className="h-8 w-64 mb-2" />
                <SkeletonBase className="h-4 w-48" />
            </div>
            <SkeletonBase className="h-10 w-32 rounded-lg" />
        </div>

        {/* Stats */}
        <StatsSkeleton />

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-6">
            <div className="card p-6">
                <SkeletonBase className="h-5 w-32 mb-6" />
                {[1, 2, 3].map((i) => (
                    <ListItemSkeleton key={i} />
                ))}
            </div>
            <div className="card p-6">
                <SkeletonBase className="h-5 w-32 mb-6" />
                <SkeletonBase className="h-48 w-full rounded-lg" />
            </div>
        </div>
    </div>
);

// Export all
export default {
    CardSkeleton,
    TableRowSkeleton,
    ProductCardSkeleton,
    ListItemSkeleton,
    StatsSkeleton,
    ProfileSkeleton,
    DashboardSkeleton
};
