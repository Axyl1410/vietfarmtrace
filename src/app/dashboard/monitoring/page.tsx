'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
    Thermometer,
    Droplets,
    Sun,
    Zap,
    Wind,
    Activity,
    MapPin,
    RefreshCw,
    TrendingUp,
    TrendingDown,
    Minus
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { mockIoTData, mockChartData } from '@/lib/mock-data';

interface SensorCardProps {
    title: string;
    value: string | number;
    unit?: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    trend?: 'up' | 'down' | 'stable';
    trendValue?: string;
    status?: 'good' | 'warning' | 'danger';
    description?: string;
}

function SensorCard({ title, value, unit, icon: Icon, trend, trendValue, status = 'good', description }: SensorCardProps) {
    const statusColors = {
        good: 'text-green-600 bg-green-50 border-green-200',
        warning: 'text-yellow-600 bg-yellow-50 border-yellow-200',
        danger: 'text-red-600 bg-red-50 border-red-200'
    };

    const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
    const trendColor = trend === 'up' ? 'text-green-500' : trend === 'down' ? 'text-red-500' : 'text-gray-500';

    return (
        <Card className={`shadow-green transition-all hover:shadow-green-lg ${statusColors[status]} border-2`}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold">
                    {value}
                    {unit && <span className="text-lg text-muted-foreground ml-1">{unit}</span>}
                </div>
                {trendValue && (
                    <p className="text-xs text-muted-foreground mt-1 flex items-center">
                        <TrendIcon className={`inline h-3 w-3 mr-1 ${trendColor}`} />
                        {trendValue}
                    </p>
                )}
                {description && (
                    <p className="text-xs text-muted-foreground mt-2">{description}</p>
                )}
            </CardContent>
        </Card>
    );
}

export default function MonitoringPage() {
    const [lastUpdate, setLastUpdate] = useState(new Date());
    const [isRefreshing, setIsRefreshing] = useState(false);

    const latestData = mockIoTData[0];

    const handleRefresh = async () => {
        setIsRefreshing(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setLastUpdate(new Date());
        setIsRefreshing(false);
    };

    const getSoilMoistureStatus = (value: number) => {
        if (value < 30) return 'danger';
        if (value < 50) return 'warning';
        return 'good';
    };

    const getTemperatureStatus = (value: number) => {
        if (value < 15 || value > 35) return 'warning';
        if (value < 10 || value > 40) return 'danger';
        return 'good';
    };

    const getPHStatus = (value: number) => {
        if (value < 5.5 || value > 7.5) return 'warning';
        if (value < 5.0 || value > 8.0) return 'danger';
        return 'good';
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Giám sát IoT</h1>
                    <p className="text-muted-foreground">
                        Theo dõi dữ liệu cảm biến thời gian thực
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="text-xs">
                        <Activity className="w-3 h-3 mr-1" />
                        Cập nhật: {lastUpdate.toLocaleTimeString('vi-VN')}
                    </Badge>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleRefresh}
                        disabled={isRefreshing}
                    >
                        <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                        Làm mới
                    </Button>
                </div>
            </div>

            {/* Location Info */}
            <Card className="shadow-green">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <MapPin className="h-5 w-5" />
                        Vị trí cảm biến
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium">{latestData.location.fieldName}</p>
                            <p className="text-sm text-muted-foreground">
                                Tọa độ: {latestData.location.lat}, {latestData.location.lng}
                            </p>
                        </div>
                        <Badge variant="outline">Đang hoạt động</Badge>
                    </div>
                </CardContent>
            </Card>

            {/* Current Sensor Values */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                <SensorCard
                    title="Nhiệt độ"
                    value={latestData.temperature}
                    unit="°C"
                    icon={Thermometer}
                    trend="up"
                    trendValue="+2.5% so với hôm qua"
                    status={getTemperatureStatus(latestData.temperature)}
                    description="Nhiệt độ môi trường"
                />

                <SensorCard
                    title="Độ ẩm đất"
                    value={latestData.soilMoisture}
                    unit="%"
                    icon={Droplets}
                    trend="down"
                    trendValue="-5% so với hôm qua"
                    status={getSoilMoistureStatus(latestData.soilMoisture)}
                    description="Cần theo dõi"
                />

                <SensorCard
                    title="Ánh sáng"
                    value={(latestData.lightIntensity / 1000).toFixed(0)}
                    unit="k lux"
                    icon={Sun}
                    trend="up"
                    trendValue="Tốt cho cây trồng"
                    status="good"
                    description="Đủ ánh sáng"
                />

                <SensorCard
                    title="pH đất"
                    value={latestData.ph}
                    icon={Zap}
                    trend="stable"
                    trendValue="Ổn định"
                    status={getPHStatus(latestData.ph)}
                    description="Trong ngưỡng tối ưu"
                />

                <SensorCard
                    title="Độ ẩm không khí"
                    value={latestData.humidity}
                    unit="%"
                    icon={Wind}
                    trend="up"
                    trendValue="+3% so với hôm qua"
                    status="good"
                    description="Phù hợp cây trồng"
                />
            </div>

            {/* Nutrient Analysis */}
            <Card className="shadow-green">
                <CardHeader>
                    <CardTitle>Phân tích dinh dưỡng đất</CardTitle>
                    <CardDescription>Thành phần dinh dưỡng chính trong đất</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium">Nitrogen (N)</span>
                                <span className="text-sm font-bold">{latestData.nutrients.nitrogen}%</span>
                            </div>
                            <Progress value={latestData.nutrients.nitrogen} className="h-3" />
                            <p className="text-xs text-muted-foreground">Tốt - Cần thiết cho lá xanh</p>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium">Phosphorus (P)</span>
                                <span className="text-sm font-bold">{latestData.nutrients.phosphorus}%</span>
                            </div>
                            <Progress value={latestData.nutrients.phosphorus} className="h-3" />
                            <p className="text-xs text-muted-foreground">Trung bình - Cần bổ sung</p>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium">Potassium (K)</span>
                                <span className="text-sm font-bold">{latestData.nutrients.potassium}%</span>
                            </div>
                            <Progress value={latestData.nutrients.potassium} className="h-3" />
                            <p className="text-xs text-muted-foreground">Tốt - Tăng cường miễn dịch</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Historical Charts */}
            <Tabs defaultValue="moisture" className="space-y-4">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="moisture">Độ ẩm đất</TabsTrigger>
                    <TabsTrigger value="temperature">Nhiệt độ</TabsTrigger>
                    <TabsTrigger value="light">Ánh sáng</TabsTrigger>
                    <TabsTrigger value="ph">pH đất</TabsTrigger>
                </TabsList>

                <TabsContent value="moisture" className="space-y-4">
                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle>Biến động độ ẩm đất 24h</CardTitle>
                            <CardDescription>Theo dõi độ ẩm đất trong 24 giờ qua</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={300}>
                                <AreaChart data={mockChartData.soilMoisture}>
                                    <defs>
                                        <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#2E7D32" stopOpacity={0.1} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                    <XAxis dataKey="time" />
                                    <YAxis domain={[0, 100]} />
                                    <Tooltip
                                        formatter={(value) => [`${value}%`, 'Độ ẩm']}
                                        labelFormatter={(label) => `Thời gian: ${label}`}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#2E7D32"
                                        fillOpacity={1}
                                        fill="url(#moistureGradient)"
                                        strokeWidth={2}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="temperature" className="space-y-4">
                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle>Biến động nhiệt độ 24h</CardTitle>
                            <CardDescription>Theo dõi nhiệt độ trong 24 giờ qua</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={mockChartData.temperature}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                    <XAxis dataKey="time" />
                                    <YAxis domain={[15, 40]} />
                                    <Tooltip
                                        formatter={(value) => [`${value}°C`, 'Nhiệt độ']}
                                        labelFormatter={(label) => `Thời gian: ${label}`}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#FF6B35"
                                        strokeWidth={3}
                                        dot={{ fill: '#FF6B35', strokeWidth: 2, r: 4 }}
                                        activeDot={{ r: 6, stroke: '#FF6B35', strokeWidth: 2 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="light" className="space-y-4">
                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle>Cường độ ánh sáng 24h</CardTitle>
                            <CardDescription>Theo dõi ánh sáng trong 24 giờ qua</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={300}>
                                <AreaChart data={[
                                    { time: '00:00', value: 0 },
                                    { time: '06:00', value: 15000 },
                                    { time: '12:00', value: 50000 },
                                    { time: '18:00', value: 20000 },
                                    { time: '24:00', value: 0 }
                                ]}>
                                    <defs>
                                        <linearGradient id="lightGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#FFA726" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#FFA726" stopOpacity={0.1} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                    <XAxis dataKey="time" />
                                    <YAxis />
                                    <Tooltip
                                        formatter={(value) => [`${value} lux`, 'Ánh sáng']}
                                        labelFormatter={(label) => `Thời gian: ${label}`}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#FFA726"
                                        fillOpacity={1}
                                        fill="url(#lightGradient)"
                                        strokeWidth={2}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="ph" className="space-y-4">
                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle>Độ pH đất 24h</CardTitle>
                            <CardDescription>Theo dõi độ axit của đất trong 24 giờ qua</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={[
                                    { time: '00:00', value: 6.8 },
                                    { time: '06:00', value: 6.7 },
                                    { time: '12:00', value: 6.9 },
                                    { time: '18:00', value: 6.8 },
                                    { time: '24:00', value: 6.8 }
                                ]}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                    <XAxis dataKey="time" />
                                    <YAxis domain={[6.0, 7.5]} />
                                    <Tooltip
                                        formatter={(value) => [value, 'pH']}
                                        labelFormatter={(label) => `Thời gian: ${label}`}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#9C27B0"
                                        strokeWidth={3}
                                        dot={{ fill: '#9C27B0', strokeWidth: 2, r: 4 }}
                                        activeDot={{ r: 6, stroke: '#9C27B0', strokeWidth: 2 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
