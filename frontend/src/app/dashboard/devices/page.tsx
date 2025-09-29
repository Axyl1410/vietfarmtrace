'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
    Power,
    Droplets,
    Wind,
    Sprout,
    Bug,
    Settings,
    Clock,
    Calendar,
    PlayCircle,
    RotateCcw,
    Timer
} from 'lucide-react';
import { mockDevices, DeviceControl } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

interface DeviceCardProps {
    device: DeviceControl;
    onToggle: (id: string) => void;
    onSchedule: (id: string, schedule: { time: string; duration: number; repeat: string }) => void;
}

function DeviceCard({ device, onToggle, onSchedule }: DeviceCardProps) {
    const [scheduleOpen, setScheduleOpen] = useState(false);
    const [scheduleData, setScheduleData] = useState({
        time: device.schedule?.time || '06:00',
        duration: device.schedule?.duration || 30,
        repeat: device.schedule?.repeat || 'daily'
    });

    const getDeviceIcon = (type: string) => {
        switch (type) {
            case 'irrigation':
                return Droplets;
            case 'fan':
                return Wind;
            case 'fertilizer':
                return Sprout;
            case 'pesticide':
                return Bug;
            default:
                return Power;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'on':
                return 'bg-green-500';
            case 'off':
                return 'bg-gray-400';
            case 'scheduled':
                return 'bg-blue-500';
            default:
                return 'bg-gray-400';
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'on':
                return 'Đang hoạt động';
            case 'off':
                return 'Tắt';
            case 'scheduled':
                return 'Đã lên lịch';
            default:
                return 'Không xác định';
        }
    };

    const Icon = getDeviceIcon(device.type);

    const handleScheduleSubmit = () => {
        onSchedule(device.id, scheduleData);
        setScheduleOpen(false);
    };

    return (
        <Card className="shadow-green transition-all hover:shadow-green-lg">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">{device.name}</CardTitle>
                            <div className="flex items-center gap-2 mt-1">
                                <div className={`w-2 h-2 rounded-full ${getStatusColor(device.status)}`} />
                                <span className="text-sm text-muted-foreground">{getStatusText(device.status)}</span>
                            </div>
                        </div>
                    </div>
                    <Switch
                        checked={device.status === 'on'}
                        onCheckedChange={() => onToggle(device.id)}
                        disabled={device.status === 'scheduled'}
                    />
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Cập nhật: {new Date(device.lastUpdated).toLocaleString('vi-VN')}
                </div>

                {device.schedule && (
                    <div className="p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                            <Calendar className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium">Lịch hoạt động</span>
                        </div>
                        <div className="text-sm text-muted-foreground space-y-1">
                            <p>Thời gian: {device.schedule.time}</p>
                            <p>Thời lượng: {device.schedule.duration} phút</p>
                            <p>Lặp lại: {device.schedule.repeat === 'daily' ? 'Hàng ngày' : 'Hàng tuần'}</p>
                        </div>
                    </div>
                )}

                <div className="flex gap-2">
                    <Dialog open={scheduleOpen} onOpenChange={setScheduleOpen}>
                        <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="flex-1">
                                <Timer className="w-4 h-4 mr-2" />
                                Lên lịch
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Lên lịch hoạt động</DialogTitle>
                                <DialogDescription>
                                    Thiết lập lịch tự động cho {device.name}
                                </DialogDescription>
                            </DialogHeader>

                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="time">Thời gian bắt đầu</Label>
                                    <Input
                                        id="time"
                                        type="time"
                                        value={scheduleData.time}
                                        onChange={(e) => setScheduleData(prev => ({ ...prev, time: e.target.value }))}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="duration">Thời lượng (phút)</Label>
                                    <Input
                                        id="duration"
                                        type="number"
                                        min="1"
                                        max="120"
                                        value={scheduleData.duration}
                                        onChange={(e) => setScheduleData(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="repeat">Lặp lại</Label>
                                    <Select
                                        value={scheduleData.repeat}
                                        onValueChange={(value) => setScheduleData(prev => ({ ...prev, repeat: value }))}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Chọn tần suất" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="daily">Hàng ngày</SelectItem>
                                            <SelectItem value="weekly">Hàng tuần</SelectItem>
                                            <SelectItem value="once">Một lần</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="flex gap-2">
                                    <Button variant="outline" onClick={() => setScheduleOpen(false)} className="flex-1">
                                        Hủy
                                    </Button>
                                    <Button onClick={handleScheduleSubmit} className="flex-1">
                                        Lưu lịch
                                    </Button>
                                </div>
                            </div>
                        </DialogContent>
                    </Dialog>

                    <Button variant="outline" size="sm">
                        <Settings className="w-4 h-4" />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}

export default function DevicesPage() {
    const [devices, setDevices] = useState<DeviceControl[]>(mockDevices);
    const { toast } = useToast();

    const handleToggleDevice = (id: string) => {
        setDevices(prev => prev.map(device => {
            if (device.id === id) {
                const newStatus = device.status === 'on' ? 'off' : 'on';
                toast({
                    title: `${device.name}`,
                    description: `Đã ${newStatus === 'on' ? 'bật' : 'tắt'} thiết bị`,
                });
                return {
                    ...device,
                    status: newStatus as 'on' | 'off' | 'scheduled',
                    lastUpdated: new Date().toISOString()
                };
            }
            return device;
        }));
    };

    const handleScheduleDevice = (id: string, schedule: { time: string; duration: number; repeat: string }) => {
        setDevices(prev => prev.map(device => {
            if (device.id === id) {
                toast({
                    title: `${device.name}`,
                    description: 'Đã cập nhật lịch hoạt động',
                });
                return {
                    ...device,
                    status: 'scheduled' as const,
                    schedule,
                    lastUpdated: new Date().toISOString()
                };
            }
            return device;
        }));
    };

    const handleQuickAction = (action: string) => {
        switch (action) {
            case 'irrigation_30min':
                toast({
                    title: 'Tưới nước khẩn cấp',
                    description: 'Đã bật hệ thống tưới nước trong 30 phút',
                });
                break;
            case 'fan_on':
                toast({
                    title: 'Thông gió',
                    description: 'Đã bật quạt thông gió',
                });
                break;
            case 'fertilizer_dose':
                toast({
                    title: 'Bón phân',
                    description: 'Đã thực hiện bón phân một lần',
                });
                break;
        }
    };

    const activeDevices = devices.filter(d => d.status === 'on').length;
    const scheduledDevices = devices.filter(d => d.status === 'scheduled').length;

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Điều khiển thiết bị</h1>
                    <p className="text-muted-foreground">
                        Quản lý và điều khiển các thiết bị IoT từ xa
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Badge variant="secondary">
                        {activeDevices} đang hoạt động
                    </Badge>
                    <Badge variant="outline">
                        {scheduledDevices} đã lên lịch
                    </Badge>
                </div>
            </div>

            {/* Quick Actions */}
            <Card className="shadow-green">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <PlayCircle className="h-5 w-5" />
                        Hành động nhanh
                    </CardTitle>
                    <CardDescription>Các thao tác điều khiển thường dùng</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Button
                            variant="outline"
                            className="h-20 flex-col gap-2"
                            onClick={() => handleQuickAction('irrigation_30min')}
                        >
                            <Droplets className="h-6 w-6 text-blue-500" />
                            <span>Tưới nước 30 phút</span>
                        </Button>

                        <Button
                            variant="outline"
                            className="h-20 flex-col gap-2"
                            onClick={() => handleQuickAction('fan_on')}
                        >
                            <Wind className="h-6 w-6 text-green-500" />
                            <span>Bật thông gió</span>
                        </Button>

                        <Button
                            variant="outline"
                            className="h-20 flex-col gap-2"
                            onClick={() => handleQuickAction('fertilizer_dose')}
                        >
                            <Sprout className="h-6 w-6 text-yellow-500" />
                            <span>Bón phân 1 lần</span>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Device Management */}
            <Tabs defaultValue="all" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="all">Tất cả thiết bị</TabsTrigger>
                    <TabsTrigger value="irrigation">Tưới tiêu</TabsTrigger>
                    <TabsTrigger value="environment">Môi trường</TabsTrigger>
                    <TabsTrigger value="nutrition">Dinh dưỡng</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {devices.map((device) => (
                            <DeviceCard
                                key={device.id}
                                device={device}
                                onToggle={handleToggleDevice}
                                onSchedule={handleScheduleDevice}
                            />
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="irrigation" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {devices.filter(d => d.type === 'irrigation').map((device) => (
                            <DeviceCard
                                key={device.id}
                                device={device}
                                onToggle={handleToggleDevice}
                                onSchedule={handleScheduleDevice}
                            />
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="environment" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {devices.filter(d => d.type === 'fan').map((device) => (
                            <DeviceCard
                                key={device.id}
                                device={device}
                                onToggle={handleToggleDevice}
                                onSchedule={handleScheduleDevice}
                            />
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="nutrition" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {devices.filter(d => ['fertilizer', 'pesticide'].includes(d.type)).map((device) => (
                            <DeviceCard
                                key={device.id}
                                device={device}
                                onToggle={handleToggleDevice}
                                onSchedule={handleScheduleDevice}
                            />
                        ))}
                    </div>
                </TabsContent>
            </Tabs>

            {/* System Status */}
            <Card className="shadow-green">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <RotateCcw className="h-5 w-5" />
                        Trạng thái hệ thống
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-4 rounded-lg bg-green-50 border border-green-200">
                            <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-2">
                                <Power className="h-6 w-6 text-white" />
                            </div>
                            <p className="font-medium">Kết nối IoT</p>
                            <p className="text-sm text-green-600">Ổn định</p>
                        </div>

                        <div className="text-center p-4 rounded-lg bg-blue-50 border border-blue-200">
                            <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center mx-auto mb-2">
                                <Clock className="h-6 w-6 text-white" />
                            </div>
                            <p className="font-medium">Đồng bộ dữ liệu</p>
                            <p className="text-sm text-blue-600">Mới nhất</p>
                        </div>

                        <div className="text-center p-4 rounded-lg bg-purple-50 border border-purple-200">
                            <div className="w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center mx-auto mb-2">
                                <Settings className="h-6 w-6 text-white" />
                            </div>
                            <p className="font-medium">AI Assistant</p>
                            <p className="text-sm text-purple-600">Đang học</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
