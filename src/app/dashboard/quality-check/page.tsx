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
import {
    Shield,
    CheckCircle,
    AlertTriangle,
    XCircle,
    TrendingUp,
    TrendingDown,
    Thermometer,
    Droplets,
    Sun,
    Zap,
    Leaf,
    Award,
    Calendar,
    MapPin,
    User,
    Download,
    Filter,
    Search,
    Eye
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { mockFarms, mockIoTData, mockSupplierRatings } from '@/lib/mock-data';

interface QualityCheck {
    id: string;
    farmId: string;
    farmName: string;
    farmerName: string;
    checkDate: string;
    status: 'passed' | 'warning' | 'failed';
    overallScore: number;
    parameters: {
        soilQuality: number;
        waterQuality: number;
        pesticides: number;
        organicCertification: number;
        traceability: number;
    };
    certifications: string[];
    notes: string;
    inspector: string;
}

const mockQualityChecks: QualityCheck[] = [
    {
        id: '1',
        farmId: 'farm1',
        farmName: 'Nông trại Xanh',
        farmerName: 'Nguyễn Văn A',
        checkDate: '2024-02-25',
        status: 'passed',
        overallScore: 92,
        parameters: {
            soilQuality: 95,
            waterQuality: 88,
            pesticides: 92,
            organicCertification: 95,
            traceability: 90
        },
        certifications: ['VietGAP', 'Organic'],
        notes: 'Chất lượng tốt, đáp ứng đầy đủ tiêu chuẩn organic',
        inspector: 'Trần Văn D'
    },
    {
        id: '2',
        farmId: 'farm2',
        farmName: 'Nông trại Hữu Cơ Miền Tây',
        farmerName: 'Trần Thị B',
        checkDate: '2024-02-23',
        status: 'warning',
        overallScore: 78,
        parameters: {
            soilQuality: 85,
            waterQuality: 72,
            pesticides: 88,
            organicCertification: 65,
            traceability: 80
        },
        certifications: ['VietGAP'],
        notes: 'Cần cải thiện quy trình theo dõi và ghi chép',
        inspector: 'Lê Thị E'
    },
    {
        id: '3',
        farmId: 'farm3',
        farmName: 'Nông trại Công Nghệ Cao',
        farmerName: 'Lê Văn C',
        checkDate: '2024-02-28',
        status: 'passed',
        overallScore: 96,
        parameters: {
            soilQuality: 98,
            waterQuality: 95,
            pesticides: 95,
            organicCertification: 92,
            traceability: 98
        },
        certifications: ['VietGAP', 'HACCP', 'ISO 22000'],
        notes: 'Xuất sắc về công nghệ và quy trình quản lý',
        inspector: 'Phạm Văn F'
    }
];

export default function QualityCheckPage() {
    const [selectedFarm, setSelectedFarm] = useState<string>('all');
    const [selectedStatus, setSelectedStatus] = useState<string>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCheck, setSelectedCheck] = useState<QualityCheck | null>(null);

    const filteredChecks = mockQualityChecks.filter(check => {
        const matchesFarm = selectedFarm === 'all' || check.farmId === selectedFarm;
        const matchesStatus = selectedStatus === 'all' || check.status === selectedStatus;
        const matchesSearch = check.farmName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            check.farmerName.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFarm && matchesStatus && matchesSearch;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'passed': return 'bg-green-500';
            case 'warning': return 'bg-yellow-500';
            case 'failed': return 'bg-red-500';
            default: return 'bg-gray-500';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'passed': return <CheckCircle className="h-4 w-4 text-green-600" />;
            case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
            case 'failed': return <XCircle className="h-4 w-4 text-red-600" />;
            default: return <Shield className="h-4 w-4" />;
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'passed': return 'Đạt chuẩn';
            case 'warning': return 'Cảnh báo';
            case 'failed': return 'Không đạt';
            default: return 'Chưa xác định';
        }
    };

    const radarData = selectedCheck ? [
        { subject: 'Chất lượng đất', A: selectedCheck.parameters.soilQuality, fullMark: 100 },
        { subject: 'Chất lượng nước', A: selectedCheck.parameters.waterQuality, fullMark: 100 },
        { subject: 'Thuốc bảo vệ', A: selectedCheck.parameters.pesticides, fullMark: 100 },
        { subject: 'Hữu cơ', A: selectedCheck.parameters.organicCertification, fullMark: 100 },
        { subject: 'Truy xuất nguồn gốc', A: selectedCheck.parameters.traceability, fullMark: 100 }
    ] : [];

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <Shield className="h-8 w-8 text-primary" />
                        Kiểm tra chất lượng
                    </h1>
                    <p className="text-muted-foreground">
                        Xem dữ liệu IoT và đánh giá chất lượng nhà cung cấp trước khi thu mua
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
                        <CardTitle className="text-sm font-medium">Tổng kiểm tra</CardTitle>
                        <Shield className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockQualityChecks.length}</div>
                        <p className="text-xs text-muted-foreground">
                            Trong tháng này
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Đạt chuẩn</CardTitle>
                        <CheckCircle className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {mockQualityChecks.filter(c => c.status === 'passed').length}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {Math.round((mockQualityChecks.filter(c => c.status === 'passed').length / mockQualityChecks.length) * 100)}% tổng số
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Điểm TB</CardTitle>
                        <Award className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {Math.round(mockQualityChecks.reduce((acc, curr) => acc + curr.overallScore, 0) / mockQualityChecks.length)}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />
                            +5% so với tháng trước
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Cảnh báo</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">
                            {mockQualityChecks.filter(c => c.status === 'warning').length}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Cần xem xét
                        </p>
                    </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="list" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="list">Danh sách kiểm tra</TabsTrigger>
                    <TabsTrigger value="realtime">Dữ liệu thời gian thực</TabsTrigger>
                    <TabsTrigger value="analytics">Phân tích</TabsTrigger>
                </TabsList>

                <TabsContent value="list" className="space-y-4">
                    {/* Filters */}
                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Filter className="h-5 w-5" />
                                Bộ lọc
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="farm-select">Nông trại</Label>
                                    <Select value={selectedFarm} onValueChange={setSelectedFarm}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Chọn nông trại" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Tất cả</SelectItem>
                                            {mockFarms.map(farm => (
                                                <SelectItem key={farm.id} value={farm.id}>
                                                    {farm.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="status-select">Trạng thái</Label>
                                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Chọn trạng thái" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Tất cả</SelectItem>
                                            <SelectItem value="passed">Đạt chuẩn</SelectItem>
                                            <SelectItem value="warning">Cảnh báo</SelectItem>
                                            <SelectItem value="failed">Không đạt</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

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
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quality Checks List */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            {filteredChecks.map((check) => (
                                <Card key={check.id} className="shadow-green cursor-pointer hover:shadow-lg transition-shadow"
                                    onClick={() => setSelectedCheck(check)}>
                                    <CardHeader>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <CardTitle className="text-lg">{check.farmName}</CardTitle>
                                                <CardDescription className="flex items-center gap-2">
                                                    <User className="h-4 w-4" />
                                                    {check.farmerName}
                                                </CardDescription>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-2xl font-bold">{check.overallScore}</div>
                                                <div className="text-sm text-muted-foreground">điểm</div>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    {getStatusIcon(check.status)}
                                                    <span className="font-medium">{getStatusText(check.status)}</span>
                                                </div>
                                                <Badge variant="outline">
                                                    <Calendar className="h-3 w-3 mr-1" />
                                                    {new Date(check.checkDate).toLocaleDateString('vi-VN')}
                                                </Badge>
                                            </div>

                                            <div className="flex flex-wrap gap-1">
                                                {check.certifications.map((cert) => (
                                                    <Badge key={cert} variant="secondary" className="text-xs">
                                                        <Award className="h-3 w-3 mr-1" />
                                                        {cert}
                                                    </Badge>
                                                ))}
                                            </div>

                                            <div className="text-sm text-muted-foreground">
                                                Kiểm tra viên: {check.inspector}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Detail View */}
                        <div className="space-y-4">
                            {selectedCheck ? (
                                <>
                                    <Card className="shadow-green">
                                        <CardHeader>
                                            <CardTitle className="flex items-center gap-2">
                                                <Eye className="h-5 w-5" />
                                                Chi tiết kiểm tra
                                            </CardTitle>
                                            <CardDescription>
                                                {selectedCheck.farmName} - {selectedCheck.farmerName}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <Label className="text-sm text-muted-foreground">Điểm tổng</Label>
                                                    <div className="text-2xl font-bold">{selectedCheck.overallScore}/100</div>
                                                </div>
                                                <div>
                                                    <Label className="text-sm text-muted-foreground">Trạng thái</Label>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        {getStatusIcon(selectedCheck.status)}
                                                        <span className="font-medium">{getStatusText(selectedCheck.status)}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <Label className="text-sm text-muted-foreground">Ghi chú</Label>
                                                <p className="mt-1">{selectedCheck.notes}</p>
                                            </div>

                                            <div className="space-y-2">
                                                <Label className="text-sm font-medium">Chi tiết đánh giá</Label>

                                                <div className="space-y-3">
                                                    <div>
                                                        <div className="flex justify-between text-sm">
                                                            <span>Chất lượng đất</span>
                                                            <span className="font-medium">{selectedCheck.parameters.soilQuality}%</span>
                                                        </div>
                                                        <Progress value={selectedCheck.parameters.soilQuality} className="h-2 mt-1" />
                                                    </div>

                                                    <div>
                                                        <div className="flex justify-between text-sm">
                                                            <span>Chất lượng nước</span>
                                                            <span className="font-medium">{selectedCheck.parameters.waterQuality}%</span>
                                                        </div>
                                                        <Progress value={selectedCheck.parameters.waterQuality} className="h-2 mt-1" />
                                                    </div>

                                                    <div>
                                                        <div className="flex justify-between text-sm">
                                                            <span>Thuốc bảo vệ</span>
                                                            <span className="font-medium">{selectedCheck.parameters.pesticides}%</span>
                                                        </div>
                                                        <Progress value={selectedCheck.parameters.pesticides} className="h-2 mt-1" />
                                                    </div>

                                                    <div>
                                                        <div className="flex justify-between text-sm">
                                                            <span>Chứng nhận hữu cơ</span>
                                                            <span className="font-medium">{selectedCheck.parameters.organicCertification}%</span>
                                                        </div>
                                                        <Progress value={selectedCheck.parameters.organicCertification} className="h-2 mt-1" />
                                                    </div>

                                                    <div>
                                                        <div className="flex justify-between text-sm">
                                                            <span>Truy xuất nguồn gốc</span>
                                                            <span className="font-medium">{selectedCheck.parameters.traceability}%</span>
                                                        </div>
                                                        <Progress value={selectedCheck.parameters.traceability} className="h-2 mt-1" />
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card className="shadow-green">
                                        <CardHeader>
                                            <CardTitle>Biểu đồ radar đánh giá</CardTitle>
                                            <CardDescription>Phân tích toàn diện các tiêu chí chất lượng</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <ResponsiveContainer width="100%" height={300}>
                                                <RadarChart data={radarData}>
                                                    <PolarGrid />
                                                    <PolarAngleAxis dataKey="subject" />
                                                    <PolarRadiusAxis domain={[0, 100]} />
                                                    <Radar
                                                        name="Điểm đánh giá"
                                                        dataKey="A"
                                                        stroke="#2E7D32"
                                                        fill="#2E7D32"
                                                        fillOpacity={0.3}
                                                        strokeWidth={2}
                                                    />
                                                </RadarChart>
                                            </ResponsiveContainer>
                                        </CardContent>
                                    </Card>
                                </>
                            ) : (
                                <Card className="shadow-green">
                                    <CardContent className="flex items-center justify-center h-64">
                                        <div className="text-center">
                                            <Eye className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                            <p className="text-muted-foreground">
                                                Chọn một báo cáo kiểm tra để xem chi tiết
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="realtime" className="space-y-4">
                    {/* Real-time IoT Data */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {mockIoTData.slice(0, 1).map((data) => (
                            <div key={data.id} className="contents">
                                <Card className="shadow-green">
                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                        <CardTitle className="text-sm font-medium">Nhiệt độ</CardTitle>
                                        <Thermometer className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">{data.temperature}°C</div>
                                        <p className="text-xs text-muted-foreground">
                                            {data.location.fieldName}
                                        </p>
                                    </CardContent>
                                </Card>

                                <Card className="shadow-green">
                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                        <CardTitle className="text-sm font-medium">Độ ẩm đất</CardTitle>
                                        <Droplets className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">{data.soilMoisture}%</div>
                                        <p className="text-xs text-muted-foreground">
                                            {data.location.fieldName}
                                        </p>
                                    </CardContent>
                                </Card>

                                <Card className="shadow-green">
                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                        <CardTitle className="text-sm font-medium">pH đất</CardTitle>
                                        <Zap className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">{data.ph}</div>
                                        <p className="text-xs text-muted-foreground">
                                            {data.location.fieldName}
                                        </p>
                                    </CardContent>
                                </Card>

                                <Card className="shadow-green">
                                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                        <CardTitle className="text-sm font-medium">Ánh sáng</CardTitle>
                                        <Sun className="h-4 w-4 text-muted-foreground" />
                                    </CardHeader>
                                    <CardContent>
                                        <div className="text-2xl font-bold">{Math.round(data.lightIntensity / 1000)}k</div>
                                        <p className="text-xs text-muted-foreground">
                                            lux - {data.location.fieldName}
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>
                        ))}
                    </div>

                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Leaf className="h-5 w-5" />
                                Dinh dưỡng đất hiện tại
                            </CardTitle>
                            <CardDescription>Các chỉ số dinh dưỡng quan trọng từ cảm biến IoT</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {mockIoTData.slice(0, 1).map((data) => (
                                <div key={data.id} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-sm font-medium">Nitrogen (N)</span>
                                            <span className="text-sm font-bold">{data.nutrients.nitrogen}%</span>
                                        </div>
                                        <Progress value={data.nutrients.nitrogen} className="h-3" />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-sm font-medium">Phosphorus (P)</span>
                                            <span className="text-sm font-bold">{data.nutrients.phosphorus}%</span>
                                        </div>
                                        <Progress value={data.nutrients.phosphorus} className="h-3" />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-sm font-medium">Potassium (K)</span>
                                            <span className="text-sm font-bold">{data.nutrients.potassium}%</span>
                                        </div>
                                        <Progress value={data.nutrients.potassium} className="h-3" />
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="analytics" className="space-y-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle>Xu hướng điểm chất lượng</CardTitle>
                                <CardDescription>Biểu đồ điểm đánh giá theo thời gian</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <LineChart data={mockQualityChecks.map(check => ({
                                        date: new Date(check.checkDate).toLocaleDateString('vi-VN'),
                                        score: check.overallScore
                                    }))}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                        <XAxis dataKey="date" />
                                        <YAxis domain={[0, 100]} />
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
                                <CardTitle>Thống kê trạng thái</CardTitle>
                                <CardDescription>Phân bổ kết quả kiểm tra chất lượng</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-600" />
                                            <span>Đạt chuẩn</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold">{mockQualityChecks.filter(c => c.status === 'passed').length}</span>
                                            <span className="text-sm text-muted-foreground">
                                                ({Math.round((mockQualityChecks.filter(c => c.status === 'passed').length / mockQualityChecks.length) * 100)}%)
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <AlertTriangle className="h-4 w-4 text-yellow-600" />
                                            <span>Cảnh báo</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold">{mockQualityChecks.filter(c => c.status === 'warning').length}</span>
                                            <span className="text-sm text-muted-foreground">
                                                ({Math.round((mockQualityChecks.filter(c => c.status === 'warning').length / mockQualityChecks.length) * 100)}%)
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <XCircle className="h-4 w-4 text-red-600" />
                                            <span>Không đạt</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold">{mockQualityChecks.filter(c => c.status === 'failed').length}</span>
                                            <span className="text-sm text-muted-foreground">
                                                ({Math.round((mockQualityChecks.filter(c => c.status === 'failed').length / mockQualityChecks.length) * 100)}%)
                                            </span>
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
