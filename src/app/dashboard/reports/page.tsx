'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
    BarChart3,
    TrendingUp,
    Calendar,
    Download,
    FileText,
    PieChart,
    LineChart
} from 'lucide-react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { mockChartData } from '@/lib/mock-data';

const COLORS = ['#2E7D32', '#4CAF50', '#8BC34A', '#CDDC39', '#FFC107'];

export default function ReportsPage() {
    const [selectedPeriod, setSelectedPeriod] = useState('month');

    // Mock data for different time periods
    const getDataByPeriod = (period: string) => {
        switch (period) {
            case 'week':
                return {
                    yield: mockChartData.yield.slice(-1),
                    soilMoisture: mockChartData.soilMoisture,
                    temperature: mockChartData.temperature
                };
            case 'year':
                return {
                    yield: [
                        { month: '2023', value: 28000 },
                        { month: '2024', value: 35000 }
                    ],
                    soilMoisture: mockChartData.soilMoisture,
                    temperature: mockChartData.temperature
                };
            default: // month
                return mockChartData;
        }
    };

    const currentData = getDataByPeriod(selectedPeriod);

    const cropDistribution = [
        { name: 'Lúa', value: 45, color: '#2E7D32' },
        { name: 'Rau cải', value: 25, color: '#4CAF50' },
        { name: 'Cà chua', value: 20, color: '#8BC34A' },
        { name: 'Khác', value: 10, color: '#CDDC39' }
    ];

    const performanceMetrics = [
        { label: 'Sản lượng trung bình', value: '2.4 tấn/ha', change: '+12%', positive: true },
        { label: 'Hiệu quả tưới nước', value: '85%', change: '+5%', positive: true },
        { label: 'Chi phí vận hành', value: '4.2M VNĐ', change: '-8%', positive: true },
        { label: 'Thời gian thu hoạch', value: '95 ngày', change: '-3 ngày', positive: true }
    ];

    const handleExportReport = (type: string) => {
        // Simulate export functionality
        console.log(`Exporting ${type} report...`);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Báo cáo & Phân tích</h1>
                    <p className="text-muted-foreground">
                        Xem báo cáo chi tiết về hoạt động nông nghiệp
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                        <SelectTrigger className="w-32">
                            <Calendar className="w-4 h-4 mr-2" />
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="week">Tuần</SelectItem>
                            <SelectItem value="month">Tháng</SelectItem>
                            <SelectItem value="year">Năm</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Xuất báo cáo
                    </Button>
                </div>
            </div>

            {/* Performance Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {performanceMetrics.map((metric, index) => (
                    <Card key={index} className="shadow-green">
                        <CardContent className="p-4">
                            <div className="space-y-2">
                                <p className="text-sm text-muted-foreground">{metric.label}</p>
                                <p className="text-2xl font-bold">{metric.value}</p>
                                <div className="flex items-center gap-1">
                                    <TrendingUp className={`h-3 w-3 ${metric.positive ? 'text-green-500' : 'text-red-500'}`} />
                                    <span className={`text-xs ${metric.positive ? 'text-green-600' : 'text-red-600'}`}>
                                        {metric.change}
                                    </span>
                                    <span className="text-xs text-muted-foreground">so với kỳ trước</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="overview">Tổng quan</TabsTrigger>
                    <TabsTrigger value="production">Sản xuất</TabsTrigger>
                    <TabsTrigger value="environment">Môi trường</TabsTrigger>
                    <TabsTrigger value="financial">Tài chính</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Yield Chart */}
                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <BarChart3 className="h-5 w-5" />
                                    Sản lượng theo thời gian
                                </CardTitle>
                                <CardDescription>Biểu đồ sản lượng {selectedPeriod === 'week' ? 'tuần' : selectedPeriod === 'month' ? 'tháng' : 'năm'}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <BarChart data={currentData.yield}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                        <XAxis dataKey="month" />
                                        <YAxis />
                                        <Tooltip formatter={(value) => [`${value} kg`, 'Sản lượng']} />
                                        <Bar dataKey="value" fill="#2E7D32" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>

                        {/* Crop Distribution */}
                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <PieChart className="h-5 w-5" />
                                    Phân bổ cây trồng
                                </CardTitle>
                                <CardDescription>Tỷ lệ diện tích theo loại cây trồng</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <RechartsPieChart>
                                        <Pie
                                            data={cropDistribution}
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={80}
                                            dataKey="value"
                                            label={({ name, value }) => `${name}: ${value}%`}
                                        >
                                            {cropDistribution.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </RechartsPieChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Environmental Conditions */}
                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <LineChart className="h-5 w-5" />
                                Điều kiện môi trường trung bình
                            </CardTitle>
                            <CardDescription>Nhiệt độ và độ ẩm đất trong khoảng thời gian đã chọn</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={300}>
                                <RechartsLineChart data={currentData.soilMoisture}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                    <XAxis dataKey="time" />
                                    <YAxis yAxisId="left" />
                                    <YAxis yAxisId="right" orientation="right" />
                                    <Tooltip />
                                    <Line
                                        yAxisId="left"
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#2E7D32"
                                        strokeWidth={2}
                                        name="Độ ẩm đất (%)"
                                    />
                                </RechartsLineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="production" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle>Sản lượng theo mùa vụ</CardTitle>
                                <CardDescription>Biểu đồ sản lượng các mùa vụ gần đây</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <AreaChart data={[
                                        { season: 'Mùa 1/2024', rice: 2400, vegetables: 800 },
                                        { season: 'Mùa 2/2024', rice: 2200, vegetables: 900 },
                                        { season: 'Mùa 3/2024', rice: 2600, vegetables: 750 },
                                    ]}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                        <XAxis dataKey="season" />
                                        <YAxis />
                                        <Tooltip />
                                        <Area type="monotone" dataKey="rice" stackId="1" stroke="#2E7D32" fill="#2E7D32" name="Lúa (kg)" />
                                        <Area type="monotone" dataKey="vegetables" stackId="1" stroke="#4CAF50" fill="#4CAF50" name="Rau (kg)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>

                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle>Chất lượng sản phẩm</CardTitle>
                                <CardDescription>Đánh giá chất lượng theo tiêu chuẩn</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-sm">Chất lượng A</span>
                                            <span className="text-sm font-medium">85%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-sm">Chất lượng B</span>
                                            <span className="text-sm font-medium">12%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '12%' }} />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-sm">Chất lượng C</span>
                                            <span className="text-sm font-medium">3%</span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div className="bg-red-500 h-2 rounded-full" style={{ width: '3%' }} />
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="environment" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle>Biến động nhiệt độ</CardTitle>
                                <CardDescription>Nhiệt độ trung bình theo thời gian</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <RechartsLineChart data={currentData.temperature}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                        <XAxis dataKey="time" />
                                        <YAxis />
                                        <Tooltip formatter={(value) => [`${value}°C`, 'Nhiệt độ']} />
                                        <Line
                                            type="monotone"
                                            dataKey="value"
                                            stroke="#FF6B35"
                                            strokeWidth={2}
                                        />
                                    </RechartsLineChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>

                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle>Tình trạng đất</CardTitle>
                                <CardDescription>Phân tích chất lượng đất theo khu vực</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-3 gap-4 text-center">
                                        <div>
                                            <p className="text-2xl font-bold text-green-600">6.8</p>
                                            <p className="text-xs text-muted-foreground">pH trung bình</p>
                                        </div>
                                        <div>
                                            <p className="text-2xl font-bold text-blue-600">65%</p>
                                            <p className="text-xs text-muted-foreground">Độ ẩm TB</p>
                                        </div>
                                        <div>
                                            <p className="text-2xl font-bold text-purple-600">78%</p>
                                            <p className="text-xs text-muted-foreground">Dinh dưỡng</p>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="p-3 rounded-lg bg-green-50 border border-green-200">
                                            <p className="text-sm font-medium text-green-800">Khu vực A</p>
                                            <p className="text-xs text-green-600">Chất lượng đất tốt - Phù hợp trồng lúa</p>
                                        </div>
                                        <div className="p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                                            <p className="text-sm font-medium text-yellow-800">Khu vực B</p>
                                            <p className="text-xs text-yellow-600">Cần bổ sung phân bón - Phù hợp trồng rau</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="financial" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle>Chi phí vận hành</CardTitle>
                                <CardDescription>Phân tích chi phí theo danh mục</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <RechartsPieChart>
                                        <Pie
                                            data={[
                                                { name: 'Giống', value: 25, color: '#2E7D32' },
                                                { name: 'Phân bón', value: 30, color: '#4CAF50' },
                                                { name: 'Thuốc BVTV', value: 20, color: '#8BC34A' },
                                                { name: 'Điện nước', value: 15, color: '#CDDC39' },
                                                { name: 'Khác', value: 10, color: '#FFC107' }
                                            ]}
                                            cx="50%"
                                            cy="50%"
                                            outerRadius={80}
                                            dataKey="value"
                                            label={({ name, value }) => `${name}: ${value}%`}
                                        >
                                            {[0, 1, 2, 3, 4].map((index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </RechartsPieChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>

                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle>Doanh thu và lợi nhuận</CardTitle>
                                <CardDescription>Tình hình tài chính theo tháng</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <BarChart data={[
                                        { month: 'T1', revenue: 12000, profit: 3000 },
                                        { month: 'T2', revenue: 8000, profit: 2000 },
                                        { month: 'T3', revenue: 15000, profit: 4500 },
                                        { month: 'T4', revenue: 18000, profit: 6000 },
                                        { month: 'T5', revenue: 22000, profit: 7500 },
                                        { month: 'T6', revenue: 16000, profit: 4800 }
                                    ]}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                        <XAxis dataKey="month" />
                                        <YAxis />
                                        <Tooltip />
                                        <Bar dataKey="revenue" fill="#2E7D32" name="Doanh thu" radius={[2, 2, 0, 0]} />
                                        <Bar dataKey="profit" fill="#4CAF50" name="Lợi nhuận" radius={[2, 2, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>

            {/* Export Options */}
            <Card className="shadow-green">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileText className="h-5 w-5" />
                        Xuất báo cáo
                    </CardTitle>
                    <CardDescription>Tải về báo cáo chi tiết theo định dạng mong muốn</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Button variant="outline" onClick={() => handleExportReport('pdf')} className="h-16 flex-col gap-2">
                            <FileText className="h-6 w-6" />
                            <span>Xuất PDF</span>
                        </Button>
                        <Button variant="outline" onClick={() => handleExportReport('excel')} className="h-16 flex-col gap-2">
                            <BarChart3 className="h-6 w-6" />
                            <span>Xuất Excel</span>
                        </Button>
                        <Button variant="outline" onClick={() => handleExportReport('csv')} className="h-16 flex-col gap-2">
                            <Download className="h-6 w-6" />
                            <span>Xuất CSV</span>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
