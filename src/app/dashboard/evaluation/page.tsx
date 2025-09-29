'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
    TrendingUp,
    Star,
    Award,
    Users,
    BarChart3,
    Target,
    User,
    Download,
    Filter,
    Search,
    GitCompare,
    Trophy,
    Medal,
    Crown
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import { mockSupplierRatings } from '@/lib/mock-data';

interface EvaluationCriteria {
    id: string;
    name: string;
    weight: number;
    enabled: boolean;
}

interface SupplierEvaluation {
    farmId: string;
    farmerName: string;
    farmName: string;
    qualityScore: number;
    reliabilityScore: number;
    overallRating: number;
    totalOrders: number;
    lastDelivery: string;
    certifications: string[];
    scores: {
        quality: number;
        reliability: number;
        sustainability: number;
        costEffectiveness: number;
        innovation: number;
    };
    trends: {
        month: string;
        score: number;
    }[];
    rank: number;
    badge: 'gold' | 'silver' | 'bronze' | 'none';
}

const evaluationCriteria: EvaluationCriteria[] = [
    { id: 'quality', name: 'Chất lượng sản phẩm', weight: 30, enabled: true },
    { id: 'reliability', name: 'Độ tin cậy', weight: 25, enabled: true },
    { id: 'sustainability', name: 'Tính bền vững', weight: 20, enabled: true },
    { id: 'cost', name: 'Hiệu quả chi phí', weight: 15, enabled: true },
    { id: 'innovation', name: 'Đổi mới công nghệ', weight: 10, enabled: true }
];

const mockExtendedSuppliers: SupplierEvaluation[] = [
    {
        ...mockSupplierRatings[0],
        scores: {
            quality: 95,
            reliability: 88,
            sustainability: 92,
            costEffectiveness: 85,
            innovation: 78
        },
        trends: [
            { month: 'Jan', score: 88 },
            { month: 'Feb', score: 90 },
            { month: 'Mar', score: 92 }
        ],
        rank: 1,
        badge: 'gold'
    },
    {
        ...mockSupplierRatings[1],
        scores: {
            quality: 88,
            reliability: 92,
            sustainability: 75,
            costEffectiveness: 90,
            innovation: 72
        },
        trends: [
            { month: 'Jan', score: 85 },
            { month: 'Feb', score: 87 },
            { month: 'Mar', score: 90 }
        ],
        rank: 2,
        badge: 'silver'
    },
    {
        ...mockSupplierRatings[2],
        scores: {
            quality: 92,
            reliability: 94,
            sustainability: 98,
            costEffectiveness: 82,
            innovation: 95
        },
        trends: [
            { month: 'Jan', score: 92 },
            { month: 'Feb', score: 93 },
            { month: 'Mar', score: 94 }
        ],
        rank: 1,
        badge: 'gold'
    }
];

const COLORS = ['#2E7D32', '#66BB6A', '#A5D6A7', '#C8E6C9'];

export default function EvaluationPage() {
    const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([]);
    const [criteria, setCriteria] = useState<EvaluationCriteria[]>(evaluationCriteria);
    const [sortBy, setSortBy] = useState<string>('overallRating');
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSuppliers = mockExtendedSuppliers
        .filter(supplier =>
            supplier.farmName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            supplier.farmerName.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .sort((a, b) => {
            const aValue = a[sortBy as keyof typeof a] as number;
            const bValue = b[sortBy as keyof typeof b] as number;
            return sortOrder === 'desc' ? bValue - aValue : aValue - bValue;
        });

    const calculateWeightedScore = (supplier: SupplierEvaluation) => {
        const enabledCriteria = criteria.filter(c => c.enabled);
        const totalWeight = enabledCriteria.reduce((sum, c) => sum + c.weight, 0);

        const weightedSum = enabledCriteria.reduce((sum, criterium) => {
            const score = supplier.scores[criterium.id as keyof typeof supplier.scores] || 0;
            return sum + (score * criterium.weight);
        }, 0);

        return Math.round(weightedSum / totalWeight);
    };

    const getRankIcon = (rank: number) => {
        switch (rank) {
            case 1: return <Crown className="h-5 w-5 text-yellow-500" />;
            case 2: return <Medal className="h-5 w-5 text-gray-400" />;
            case 3: return <Trophy className="h-5 w-5 text-orange-400" />;
            default: return <Award className="h-5 w-5 text-muted-foreground" />;
        }
    };

    const getBadgeColor = (badge: string) => {
        switch (badge) {
            case 'gold': return 'bg-yellow-500';
            case 'silver': return 'bg-gray-400';
            case 'bronze': return 'bg-orange-400';
            default: return 'bg-muted';
        }
    };

    const comparisonData = selectedSuppliers.length > 0
        ? criteria.map(criterium => {
            const dataPoint: Record<string, unknown> = { category: criterium.name };
            selectedSuppliers.forEach(supplierId => {
                const supplier = mockExtendedSuppliers.find(s => s.farmId === supplierId);
                if (supplier) {
                    dataPoint[supplier.farmName] = supplier.scores[criterium.id as keyof typeof supplier.scores];
                }
            });
            return dataPoint;
        })
        : [];

    const pieChartData = criteria.map((criterium, index) => ({
        name: criterium.name,
        value: criterium.weight,
        color: COLORS[index % COLORS.length]
    }));

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <TrendingUp className="h-8 w-8 text-primary" />
                        Đánh giá & So sánh
                    </h1>
                    <p className="text-muted-foreground">
                        Xếp hạng và so sánh nhà cung cấp dựa trên dữ liệu thực tế
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Xuất báo cáo
                    </Button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Tổng nhà cung cấp</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockExtendedSuppliers.length}</div>
                        <p className="text-xs text-muted-foreground">
                            Đang hoạt động
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Điểm TB</CardTitle>
                        <Star className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {Math.round(mockExtendedSuppliers.reduce((acc, curr) => acc + curr.overallRating, 0) / mockExtendedSuppliers.length)}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />
                            +3% so với tháng trước
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Top performer</CardTitle>
                        <Crown className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-lg font-bold">
                            {mockExtendedSuppliers.find(s => s.rank === 1)?.farmName}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Điểm: {mockExtendedSuppliers.find(s => s.rank === 1)?.overallRating}
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Đang so sánh</CardTitle>
                        <GitCompare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{selectedSuppliers.length}</div>
                        <p className="text-xs text-muted-foreground">
                            Nhà cung cấp được chọn
                        </p>
                    </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="ranking" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="ranking">Xếp hạng</TabsTrigger>
                    <TabsTrigger value="comparison">So sánh</TabsTrigger>
                    <TabsTrigger value="criteria">Tiêu chí đánh giá</TabsTrigger>
                    <TabsTrigger value="analytics">Phân tích</TabsTrigger>
                </TabsList>

                <TabsContent value="ranking" className="space-y-4">
                    {/* Filters */}
                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Filter className="h-5 w-5" />
                                Bộ lọc và sắp xếp
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="search">Tìm kiếm</Label>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="search"
                                            placeholder="Tên nông trại hoặc nông dân"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="pl-10"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="sort-by">Sắp xếp theo</Label>
                                    <Select value={sortBy} onValueChange={setSortBy}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="overallRating">Điểm tổng</SelectItem>
                                            <SelectItem value="qualityScore">Chất lượng</SelectItem>
                                            <SelectItem value="reliabilityScore">Độ tin cậy</SelectItem>
                                            <SelectItem value="totalOrders">Số đơn hàng</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="sort-order">Thứ tự</Label>
                                    <Select value={sortOrder} onValueChange={(value: 'asc' | 'desc') => setSortOrder(value)}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="desc">Cao đến thấp</SelectItem>
                                            <SelectItem value="asc">Thấp đến cao</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Ranking List */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                        {filteredSuppliers.map((supplier, index) => (
                            <Card key={supplier.farmId} className="shadow-green hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            {getRankIcon(index + 1)}
                                            <div>
                                                <CardTitle className="text-lg">{supplier.farmName}</CardTitle>
                                                <CardDescription className="flex items-center gap-2">
                                                    <User className="h-4 w-4" />
                                                    {supplier.farmerName}
                                                </CardDescription>
                                            </div>
                                        </div>
                                        <div className={`w-3 h-3 rounded-full ${getBadgeColor(supplier.badge)}`} />
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Điểm tổng</span>
                                        <span className="text-2xl font-bold">{supplier.overallRating}</span>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span>Chất lượng</span>
                                            <span className="font-medium">{supplier.scores.quality}%</span>
                                        </div>
                                        <Progress value={supplier.scores.quality} className="h-2" />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span>Độ tin cậy</span>
                                            <span className="font-medium">{supplier.scores.reliability}%</span>
                                        </div>
                                        <Progress value={supplier.scores.reliability} className="h-2" />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span>Bền vững</span>
                                            <span className="font-medium">{supplier.scores.sustainability}%</span>
                                        </div>
                                        <Progress value={supplier.scores.sustainability} className="h-2" />
                                    </div>

                                    <div className="flex flex-wrap gap-1 mt-3">
                                        {supplier.certifications.map((cert) => (
                                            <Badge key={cert} variant="secondary" className="text-xs">
                                                <Award className="h-3 w-3 mr-1" />
                                                {cert}
                                            </Badge>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                                        <span>{supplier.totalOrders} đơn hàng</span>
                                        <span>Gần nhất: {new Date(supplier.lastDelivery).toLocaleDateString('vi-VN')}</span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Checkbox
                                            id={`supplier-${supplier.farmId}`}
                                            checked={selectedSuppliers.includes(supplier.farmId)}
                                            onCheckedChange={(checked) => {
                                                if (checked) {
                                                    setSelectedSuppliers([...selectedSuppliers, supplier.farmId]);
                                                } else {
                                                    setSelectedSuppliers(selectedSuppliers.filter(id => id !== supplier.farmId));
                                                }
                                            }}
                                        />
                                        <Label htmlFor={`supplier-${supplier.farmId}`} className="text-sm">
                                            Chọn để so sánh
                                        </Label>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="comparison" className="space-y-4">
                    {selectedSuppliers.length < 2 ? (
                        <Card className="shadow-green">
                            <CardContent className="flex items-center justify-center h-64">
                                <div className="text-center">
                                    <GitCompare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                    <p className="text-muted-foreground mb-2">
                                        Chọn ít nhất 2 nhà cung cấp để so sánh
                                    </p>
                                    <Button
                                        variant="outline"
                                        onClick={() => setSelectedSuppliers([mockExtendedSuppliers[0].farmId, mockExtendedSuppliers[1].farmId])}
                                    >
                                        Chọn mẫu để demo
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-6">
                            {/* Comparison Table */}
                            <Card className="shadow-green">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <BarChart3 className="h-5 w-5" />
                                        So sánh chi tiết
                                    </CardTitle>
                                    <CardDescription>
                                        So sánh {selectedSuppliers.length} nhà cung cấp được chọn
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="overflow-x-auto">
                                        <table className="w-full border-collapse">
                                            <thead>
                                                <tr className="border-b">
                                                    <th className="text-left p-3">Tiêu chí</th>
                                                    {selectedSuppliers.map(supplierId => {
                                                        const supplier = mockExtendedSuppliers.find(s => s.farmId === supplierId);
                                                        return (
                                                            <th key={supplierId} className="text-center p-3">
                                                                {supplier?.farmName}
                                                            </th>
                                                        );
                                                    })}
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {criteria.map(criterium => (
                                                    <tr key={criterium.id} className="border-b">
                                                        <td className="p-3 font-medium">{criterium.name}</td>
                                                        {selectedSuppliers.map(supplierId => {
                                                            const supplier = mockExtendedSuppliers.find(s => s.farmId === supplierId);
                                                            const score = supplier?.scores[criterium.id as keyof typeof supplier.scores] || 0;
                                                            return (
                                                                <td key={supplierId} className="p-3 text-center">
                                                                    <div className="flex items-center justify-center gap-2">
                                                                        <span className="font-bold">{score}</span>
                                                                        <Progress value={score} className="w-16 h-2" />
                                                                    </div>
                                                                </td>
                                                            );
                                                        })}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Radar Chart Comparison */}
                            <Card className="shadow-green">
                                <CardHeader>
                                    <CardTitle>Biểu đồ radar so sánh</CardTitle>
                                    <CardDescription>Trực quan hóa điểm số các tiêu chí</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ResponsiveContainer width="100%" height={400}>
                                        <RadarChart data={comparisonData}>
                                            <PolarGrid />
                                            <PolarAngleAxis dataKey="category" />
                                            <PolarRadiusAxis domain={[0, 100]} />
                                            {selectedSuppliers.map((supplierId, index) => {
                                                const supplier = mockExtendedSuppliers.find(s => s.farmId === supplierId);
                                                if (!supplier) return null;
                                                return (
                                                    <Radar
                                                        key={supplierId}
                                                        name={supplier.farmName}
                                                        dataKey={supplier.farmName}
                                                        stroke={COLORS[index % COLORS.length]}
                                                        fill={COLORS[index % COLORS.length]}
                                                        fillOpacity={0.3}
                                                        strokeWidth={2}
                                                    />
                                                );
                                            })}
                                            <Tooltip />
                                        </RadarChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>

                            {/* Bar Chart Comparison */}
                            <Card className="shadow-green">
                                <CardHeader>
                                    <CardTitle>Biểu đồ cột so sánh</CardTitle>
                                    <CardDescription>So sánh điểm số theo từng tiêu chí</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ResponsiveContainer width="100%" height={300}>
                                        <BarChart data={comparisonData}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                            <XAxis dataKey="category" />
                                            <YAxis domain={[0, 100]} />
                                            <Tooltip />
                                            {selectedSuppliers.map((supplierId, index) => {
                                                const supplier = mockExtendedSuppliers.find(s => s.farmId === supplierId);
                                                if (!supplier) return null;
                                                return (
                                                    <Bar
                                                        key={supplierId}
                                                        dataKey={supplier.farmName}
                                                        fill={COLORS[index % COLORS.length]}
                                                        radius={[4, 4, 0, 0]}
                                                    />
                                                );
                                            })}
                                        </BarChart>
                                    </ResponsiveContainer>
                                </CardContent>
                            </Card>
                        </div>
                    )}
                </TabsContent>

                <TabsContent value="criteria" className="space-y-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Target className="h-5 w-5" />
                                    Cấu hình tiêu chí
                                </CardTitle>
                                <CardDescription>
                                    Điều chỉnh trọng số và bật/tắt các tiêu chí đánh giá
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {criteria.map((criterium) => (
                                    <div key={criterium.id} className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Checkbox
                                                    checked={criterium.enabled}
                                                    onCheckedChange={(checked) => {
                                                        setCriteria(prev => prev.map(c =>
                                                            c.id === criterium.id ? { ...c, enabled: !!checked } : c
                                                        ));
                                                    }}
                                                />
                                                <Label className="font-medium">{criterium.name}</Label>
                                            </div>
                                            <Badge variant={criterium.enabled ? "default" : "secondary"}>
                                                {criterium.weight}%
                                            </Badge>
                                        </div>
                                        <div className="ml-6">
                                            <Input
                                                type="range"
                                                min="5"
                                                max="50"
                                                step="5"
                                                value={criterium.weight}
                                                onChange={(e) => {
                                                    setCriteria(prev => prev.map(c =>
                                                        c.id === criterium.id ? { ...c, weight: parseInt(e.target.value) } : c
                                                    ));
                                                }}
                                                disabled={!criterium.enabled}
                                                className="w-full"
                                            />
                                        </div>
                                    </div>
                                ))}

                                <div className="pt-4 border-t">
                                    <div className="flex justify-between text-sm">
                                        <span className="font-medium">Tổng trọng số:</span>
                                        <span className="font-bold">
                                            {criteria.filter(c => c.enabled).reduce((sum, c) => sum + c.weight, 0)}%
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle>Phân bổ trọng số</CardTitle>
                                <CardDescription>Biểu đồ tròn hiển thị tỷ lệ các tiêu chí</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={300}>
                                    <PieChart>
                                        <Pie
                                            data={pieChartData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={120}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {pieChartData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value) => [`${value}%`, 'Trọng số']} />
                                    </PieChart>
                                </ResponsiveContainer>

                                <div className="mt-4 space-y-2">
                                    {pieChartData.map((entry) => (
                                        <div key={entry.name} className="flex items-center gap-2">
                                            <div
                                                className="w-3 h-3 rounded-full"
                                                style={{ backgroundColor: entry.color }}
                                            />
                                            <span className="text-sm">{entry.name}</span>
                                            <span className="text-sm font-medium ml-auto">{entry.value}%</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="analytics" className="space-y-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle>Xu hướng điểm đánh giá</CardTitle>
                                <CardDescription>Biến đổi điểm số theo thời gian</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <LineChart data={mockExtendedSuppliers[0].trends}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                        <XAxis dataKey="month" />
                                        <YAxis domain={[80, 100]} />
                                        <Tooltip />
                                        <Line
                                            type="monotone"
                                            dataKey="score"
                                            stroke="#2E7D32"
                                            strokeWidth={3}
                                            dot={{ fill: '#2E7D32', strokeWidth: 2, r: 6 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>

                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle>Phân bố điểm số</CardTitle>
                                <CardDescription>Thống kê điểm đánh giá tổng thể</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-3 gap-4 text-center">
                                        <div>
                                            <div className="text-2xl font-bold text-green-600">
                                                {mockExtendedSuppliers.filter(s => s.overallRating >= 90).length}
                                            </div>
                                            <div className="text-sm text-muted-foreground">Xuất sắc (≥90)</div>
                                        </div>
                                        <div>
                                            <div className="text-2xl font-bold text-blue-600">
                                                {mockExtendedSuppliers.filter(s => s.overallRating >= 80 && s.overallRating < 90).length}
                                            </div>
                                            <div className="text-sm text-muted-foreground">Tốt (80-89)</div>
                                        </div>
                                        <div>
                                            <div className="text-2xl font-bold text-yellow-600">
                                                {mockExtendedSuppliers.filter(s => s.overallRating < 80).length}
                                            </div>
                                            <div className="text-sm text-muted-foreground">Trung bình (&lt;80)</div>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span>Điểm cao nhất</span>
                                                <span className="font-bold">{Math.max(...mockExtendedSuppliers.map(s => s.overallRating))}</span>
                                            </div>
                                            <Progress value={Math.max(...mockExtendedSuppliers.map(s => s.overallRating))} className="h-2" />
                                        </div>

                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span>Điểm trung bình</span>
                                                <span className="font-bold">
                                                    {Math.round(mockExtendedSuppliers.reduce((acc, curr) => acc + curr.overallRating, 0) / mockExtendedSuppliers.length)}
                                                </span>
                                            </div>
                                            <Progress
                                                value={Math.round(mockExtendedSuppliers.reduce((acc, curr) => acc + curr.overallRating, 0) / mockExtendedSuppliers.length)}
                                                className="h-2"
                                            />
                                        </div>

                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span>Điểm thấp nhất</span>
                                                <span className="font-bold">{Math.min(...mockExtendedSuppliers.map(s => s.overallRating))}</span>
                                            </div>
                                            <Progress value={Math.min(...mockExtendedSuppliers.map(s => s.overallRating))} className="h-2" />
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
