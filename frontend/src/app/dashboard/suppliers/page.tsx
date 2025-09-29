'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    Search,
    MapPin,
    Star,
    TrendingUp,
    Package,
    Filter,
    Eye,
    ChevronRight,
    Award,
    Truck
} from 'lucide-react';
import { mockFarms, mockSupplierRatings } from '@/lib/mock-data';

interface SupplierCardProps {
    supplier: {
        farmId: string;
        farmerName: string;
        farmName: string;
        qualityScore: number;
        reliabilityScore: number;
        overallRating: number;
        totalOrders: number;
        lastDelivery: string;
        certifications: string[];
    };
    farm: {
        id: string;
        name: string;
        farmerId: string;
        area: number;
        crops: string[];
        location: string;
        coordinates: { lat: number; lng: number };
        qualityScore: number;
        certifications: string[];
        lastHarvest?: string;
        nextHarvest?: string;
    };
    onViewDetails: (id: string) => void;
}

function SupplierCard({ supplier, farm, onViewDetails }: SupplierCardProps) {
    const getRatingColor = (rating: number) => {
        if (rating >= 90) return 'text-green-600 bg-green-50 border-green-200';
        if (rating >= 75) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
        return 'text-red-600 bg-red-50 border-red-200';
    };

    const getStatusBadge = (lastDelivery: string) => {
        const daysSince = Math.floor((Date.now() - new Date(lastDelivery).getTime()) / (1000 * 60 * 60 * 24));
        if (daysSince <= 7) return <Badge className="bg-green-100 text-green-800">Hoạt động</Badge>;
        if (daysSince <= 30) return <Badge variant="secondary">Bình thường</Badge>;
        return <Badge variant="outline">Ít hoạt động</Badge>;
    };

    return (
        <Card className="shadow-green transition-all hover:shadow-green-lg cursor-pointer" onClick={() => onViewDetails(supplier.farmId)}>
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <Avatar className="w-12 h-12">
                            <AvatarImage src="/logo.png" />
                            <AvatarFallback className="bg-primary/10 text-primary">
                                {supplier.farmerName.charAt(0)}
                            </AvatarFallback>
                        </Avatar>
                        <div>
                            <h3 className="font-semibold">{supplier.farmerName}</h3>
                            <p className="text-sm text-muted-foreground">{supplier.farmName}</p>
                            <div className="flex items-center gap-1 mt-1">
                                <MapPin className="h-3 w-3 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">{farm.location}</span>
                            </div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className={`text-2xl font-bold px-2 py-1 rounded border ${getRatingColor(supplier.overallRating)}`}>
                            {supplier.overallRating}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">Điểm tổng</p>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                {/* Status */}
                <div className="flex items-center justify-between">
                    {getStatusBadge(supplier.lastDelivery)}
                    <span className="text-xs text-muted-foreground">
                        Giao hàng lần cuối: {new Date(supplier.lastDelivery).toLocaleDateString('vi-VN')}
                    </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                        <p className="text-lg font-bold">{supplier.qualityScore}</p>
                        <p className="text-xs text-muted-foreground">Chất lượng</p>
                    </div>
                    <div className="text-center">
                        <p className="text-lg font-bold">{supplier.reliabilityScore}</p>
                        <p className="text-xs text-muted-foreground">Uy tín</p>
                    </div>
                    <div className="text-center">
                        <p className="text-lg font-bold">{supplier.totalOrders}</p>
                        <p className="text-xs text-muted-foreground">Đơn hàng</p>
                    </div>
                </div>

                {/* Certifications */}
                <div className="space-y-2">
                    <p className="text-sm font-medium">Chứng nhận:</p>
                    <div className="flex flex-wrap gap-1">
                        {supplier.certifications.map((cert: string, index: number) => (
                            <Badge key={index} variant="outline" className="text-xs">
                                <Award className="w-3 h-3 mr-1" />
                                {cert}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* Crops */}
                <div className="space-y-2">
                    <p className="text-sm font-medium">Sản phẩm:</p>
                    <div className="flex flex-wrap gap-1">
                        {farm.crops.slice(0, 3).map((crop: string, index: number) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                                {crop}
                            </Badge>
                        ))}
                        {farm.crops.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                                +{farm.crops.length - 3} khác
                            </Badge>
                        )}
                    </div>
                </div>

                {/* Action */}
                <Button variant="outline" className="w-full" onClick={(e) => { e.stopPropagation(); onViewDetails(supplier.farmId); }}>
                    <Eye className="w-4 h-4 mr-2" />
                    Xem chi tiết
                    <ChevronRight className="w-4 h-4 ml-auto" />
                </Button>
            </CardContent>
        </Card>
    );
}

export default function SuppliersPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTab, setSelectedTab] = useState('all');

    const handleViewDetails = (farmId: string) => {
        // Navigate to supplier detail page
        console.log('View details for farm:', farmId);
    };

    const filteredSuppliers = mockSupplierRatings.filter(supplier => {
        const matchesSearch = supplier.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            supplier.farmName.toLowerCase().includes(searchTerm.toLowerCase());

        switch (selectedTab) {
            case 'top-rated':
                return matchesSearch && supplier.overallRating >= 90;
            case 'active':
                const daysSince = Math.floor((Date.now() - new Date(supplier.lastDelivery).getTime()) / (1000 * 60 * 60 * 24));
                return matchesSearch && daysSince <= 7;
            case 'certified':
                return matchesSearch && supplier.certifications.length >= 2;
            default:
                return matchesSearch;
        }
    });

    const topSuppliers = mockSupplierRatings
        .sort((a, b) => b.overallRating - a.overallRating)
        .slice(0, 3);

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Quản lý nhà cung cấp</h1>
                    <p className="text-muted-foreground">
                        Theo dõi và đánh giá các nhà cung cấp nông sản
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Tìm kiếm nhà cung cấp..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 w-64"
                        />
                    </div>
                    <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Bộ lọc
                    </Button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="shadow-green">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <Package className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{mockSupplierRatings.length}</p>
                                <p className="text-xs text-muted-foreground">Tổng nhà cung cấp</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                                <Star className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">
                                    {(mockSupplierRatings.reduce((acc, curr) => acc + curr.overallRating, 0) / mockSupplierRatings.length).toFixed(1)}
                                </p>
                                <p className="text-xs text-muted-foreground">Điểm TB</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                                <Award className="h-5 w-5 text-yellow-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">
                                    {mockSupplierRatings.filter(s => s.overallRating >= 90).length}
                                </p>
                                <p className="text-xs text-muted-foreground">Hạng A</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                                <Truck className="h-5 w-5 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">
                                    {mockSupplierRatings.reduce((acc, curr) => acc + curr.totalOrders, 0)}
                                </p>
                                <p className="text-xs text-muted-foreground">Tổng đơn hàng</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Top Suppliers */}
            <Card className="shadow-green">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Nhà cung cấp hàng đầu
                    </CardTitle>
                    <CardDescription>Top 3 nhà cung cấp có điểm đánh giá cao nhất</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {topSuppliers.map((supplier, index) => {
                            const farm = mockFarms.find(f => f.id === supplier.farmId);
                            if (!farm) return null;

                            return (
                                <div key={supplier.farmId} className="flex items-center gap-4 p-4 rounded-lg border">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${index === 0 ? 'bg-yellow-500' :
                                            index === 1 ? 'bg-gray-400' : 'bg-orange-400'
                                        }`}>
                                        {index + 1}
                                    </div>
                                    <Avatar className="w-12 h-12">
                                        <AvatarImage src="/logo.png" />
                                        <AvatarFallback className="bg-primary/10 text-primary">
                                            {supplier.farmerName.charAt(0)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                        <h4 className="font-medium">{supplier.farmerName}</h4>
                                        <p className="text-sm text-muted-foreground">{supplier.farmName}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            {supplier.certifications.slice(0, 2).map((cert, i) => (
                                                <Badge key={i} variant="outline" className="text-xs">
                                                    {cert}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xl font-bold text-primary">{supplier.overallRating}</div>
                                        <div className="text-xs text-muted-foreground">{supplier.totalOrders} đơn hàng</div>
                                    </div>
                                    <Button variant="ghost" size="sm" onClick={() => handleViewDetails(supplier.farmId)}>
                                        <ChevronRight className="w-4 h-4" />
                                    </Button>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            {/* Suppliers List */}
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
                <TabsList>
                    <TabsTrigger value="all">Tất cả ({mockSupplierRatings.length})</TabsTrigger>
                    <TabsTrigger value="top-rated">Hạng A ({mockSupplierRatings.filter(s => s.overallRating >= 90).length})</TabsTrigger>
                    <TabsTrigger value="active">Hoạt động</TabsTrigger>
                    <TabsTrigger value="certified">Có chứng nhận</TabsTrigger>
                </TabsList>

                <TabsContent value={selectedTab} className="space-y-4">
                    {filteredSuppliers.length === 0 ? (
                        <Card className="shadow-green">
                            <CardContent className="text-center py-12">
                                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                <h3 className="text-lg font-medium mb-2">Không tìm thấy nhà cung cấp</h3>
                                <p className="text-muted-foreground">
                                    Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc
                                </p>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredSuppliers.map((supplier) => {
                                const farm = mockFarms.find(f => f.id === supplier.farmId);
                                if (!farm) return null;

                                return (
                                    <SupplierCard
                                        key={supplier.farmId}
                                        supplier={supplier}
                                        farm={farm}
                                        onViewDetails={handleViewDetails}
                                    />
                                );
                            })}
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
}
