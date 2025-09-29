'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
    Thermometer,
    Droplets,
    Sun,
    Zap,
    TrendingUp,
    TrendingDown,
    AlertTriangle,
    CheckCircle,
    Clock,
    Leaf
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { User, getUserFromStorage } from '@/lib/auth';
import { mockIoTData, mockAlerts, mockChartData, mockFarms, mockSupplierRatings } from '@/lib/mock-data';

export default function DashboardPage() {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const userData = getUserFromStorage();
        setUser(userData);
    }, []);

    if (!user) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
            </div>
        );
    }


    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold">
                        Chào mừng, {user.name}
                    </h1>
                    <p className="text-muted-foreground">
                        {user.role === 'farmer'
                            ? 'Theo dõi và quản lý nông trại của bạn'
                            : 'Quản lý chuỗi cung ứng nông sản'
                        }
                    </p>
                </div>
                <Badge variant="secondary" className="w-fit">
                    {user.role === 'farmer' ? 'Nông dân' : 'Doanh nghiệp'}
                </Badge>
            </div>

            {user.role === 'farmer' ? (
                <FarmerDashboard />
            ) : (
                <EnterpriseDashboard />
            )}
        </div>
    );
}

function FarmerDashboard() {
    const latestData = mockIoTData[0];
    const unreadAlerts = mockAlerts.filter(alert => !alert.isRead);

    return (
        <>
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Nhiệt độ</CardTitle>
                        <Thermometer className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{latestData.temperature}°C</div>
                        <p className="text-xs text-muted-foreground">
                            <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />
                            +2.5% so với hôm qua
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Độ ẩm đất</CardTitle>
                        <Droplets className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{latestData.soilMoisture}%</div>
                        <p className="text-xs text-muted-foreground">
                            <TrendingDown className="inline h-3 w-3 mr-1 text-red-500" />
                            -5% so với hôm qua
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Cường độ ánh sáng</CardTitle>
                        <Sun className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{(latestData.lightIntensity / 1000).toFixed(0)}k lux</div>
                        <p className="text-xs text-muted-foreground">
                            <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />
                            Tốt cho cây trồng
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">pH đất</CardTitle>
                        <Zap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{latestData.ph}</div>
                        <p className="text-xs text-muted-foreground">
                            <CheckCircle className="inline h-3 w-3 mr-1 text-green-500" />
                            Trong ngưỡng tối ưu
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="shadow-green">
                    <CardHeader>
                        <CardTitle>Độ ẩm đất 24h</CardTitle>
                        <CardDescription>Biểu đồ độ ẩm đất trong 24 giờ qua</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={200}>
                            <LineChart data={mockChartData.soilMoisture}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                <XAxis dataKey="time" />
                                <YAxis />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#2E7D32"
                                    strokeWidth={2}
                                    dot={{ fill: '#2E7D32', strokeWidth: 2 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader>
                        <CardTitle>Nhiệt độ 24h</CardTitle>
                        <CardDescription>Biểu đồ nhiệt độ trong 24 giờ qua</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={200}>
                            <LineChart data={mockChartData.temperature}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                <XAxis dataKey="time" />
                                <YAxis />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#FF6B35"
                                    strokeWidth={2}
                                    dot={{ fill: '#FF6B35', strokeWidth: 2 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Alerts and Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="shadow-green">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5" />
                            Cảnh báo mới nhất
                        </CardTitle>
                        <CardDescription>
                            {unreadAlerts.length} cảnh báo chưa đọc
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {unreadAlerts.slice(0, 3).map((alert) => (
                            <div key={alert.id} className="flex items-start gap-3 p-3 rounded-lg border">
                                <div className={`w-2 h-2 rounded-full mt-2 ${alert.type === 'danger' ? 'bg-red-500' :
                                        alert.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                                    }`} />
                                <div className="flex-1">
                                    <h4 className="font-medium">{alert.title}</h4>
                                    <p className="text-sm text-muted-foreground">{alert.message}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        <Clock className="inline h-3 w-3 mr-1" />
                                        {new Date(alert.timestamp).toLocaleTimeString('vi-VN')}
                                    </p>
                                </div>
                            </div>
                        ))}
                        <Button variant="outline" className="w-full">
                            Xem tất cả cảnh báo
                        </Button>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Leaf className="h-5 w-5" />
                            Tình trạng dinh dưỡng
                        </CardTitle>
                        <CardDescription>Chỉ số dinh dưỡng đất hiện tại</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className="text-sm">Nitrogen (N)</span>
                                <span className="text-sm font-medium">{latestData.nutrients.nitrogen}%</span>
                            </div>
                            <Progress value={latestData.nutrients.nitrogen} className="h-2" />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className="text-sm">Phosphorus (P)</span>
                                <span className="text-sm font-medium">{latestData.nutrients.phosphorus}%</span>
                            </div>
                            <Progress value={latestData.nutrients.phosphorus} className="h-2" />
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span className="text-sm">Potassium (K)</span>
                                <span className="text-sm font-medium">{latestData.nutrients.potassium}%</span>
                            </div>
                            <Progress value={latestData.nutrients.potassium} className="h-2" />
                        </div>

                        <Button variant="outline" className="w-full mt-4">
                            Xem chi tiết dinh dưỡng
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

function EnterpriseDashboard() {
    return (
        <>
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Tổng nhà cung cấp</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockFarms.length}</div>
                        <p className="text-xs text-muted-foreground">
                            +2 nhà cung cấp mới tháng này
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Điểm chất lượng TB</CardTitle>
                        <CheckCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {(mockSupplierRatings.reduce((acc, curr) => acc + curr.qualityScore, 0) / mockSupplierRatings.length).toFixed(1)}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Trên thang điểm 100
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Đơn hàng tháng này</CardTitle>
                        <Zap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {mockSupplierRatings.reduce((acc, curr) => acc + curr.totalOrders, 0)}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            <TrendingUp className="inline h-3 w-3 mr-1 text-green-500" />
                            +12% so với tháng trước
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Chứng nhận</CardTitle>
                        <Badge className="h-4 w-4 rounded-full p-0" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {mockFarms.reduce((acc, farm) => acc + farm.certifications.length, 0)}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Tổng số chứng nhận
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="shadow-green">
                    <CardHeader>
                        <CardTitle>Đánh giá nhà cung cấp</CardTitle>
                        <CardDescription>Xếp hạng chất lượng các nhà cung cấp</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={mockSupplierRatings}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                <XAxis dataKey="farmName" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="qualityScore" fill="#2E7D32" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader>
                        <CardTitle>Sản lượng theo tháng</CardTitle>
                        <CardDescription>Biểu đồ sản lượng thu mua 6 tháng qua</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={mockChartData.yield}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#2E7D32"
                                    strokeWidth={3}
                                    dot={{ fill: '#2E7D32', strokeWidth: 2, r: 6 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>

            {/* Supplier List */}
            <Card className="shadow-green">
                <CardHeader>
                    <CardTitle>Nhà cung cấp hàng đầu</CardTitle>
                    <CardDescription>Top 3 nhà cung cấp có điểm đánh giá cao nhất</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {mockSupplierRatings
                            .sort((a, b) => b.overallRating - a.overallRating)
                            .slice(0, 3)
                            .map((supplier, index) => (
                                <div key={supplier.farmId} className="flex items-center justify-between p-4 rounded-lg border">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${index === 0 ? 'bg-yellow-500' :
                                                index === 1 ? 'bg-gray-400' : 'bg-orange-400'
                                            }`}>
                                            {index + 1}
                                        </div>
                                        <div>
                                            <h4 className="font-medium">{supplier.farmerName}</h4>
                                            <p className="text-sm text-muted-foreground">{supplier.farmName}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-lg">{supplier.overallRating}/100</div>
                                        <div className="text-xs text-muted-foreground">{supplier.totalOrders} đơn hàng</div>
                                    </div>
                                </div>
                            ))}
                        <Button variant="outline" className="w-full">
                            Xem tất cả nhà cung cấp
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </>
    );
}
