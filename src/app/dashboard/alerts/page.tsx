'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
    AlertTriangle,
    CheckCircle,
    Clock,
    Bell,
    Shield,
    Eye,
    EyeOff,
    Filter,
    Lightbulb,
    WifiOff
} from 'lucide-react';
import { mockAlerts, AlertData } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

interface AlertCardProps {
    alert: AlertData;
    onMarkAsRead: (id: string) => void;
}

function AlertCard({ alert, onMarkAsRead }: AlertCardProps) {
    const getAlertIcon = (type: string) => {
        switch (type) {
            case 'danger':
                return <AlertTriangle className="h-5 w-5 text-red-500" />;
            case 'warning':
                return <Shield className="h-5 w-5 text-yellow-500" />;
            default:
                return <Bell className="h-5 w-5 text-blue-500" />;
        }
    };

    const getAlertColor = (type: string, isRead: boolean) => {
        const opacity = isRead ? 'opacity-60' : '';
        switch (type) {
            case 'danger':
                return `border-red-200 bg-red-50 ${opacity}`;
            case 'warning':
                return `border-yellow-200 bg-yellow-50 ${opacity}`;
            default:
                return `border-blue-200 bg-blue-50 ${opacity}`;
        }
    };

    return (
        <Card className={`transition-all hover:shadow-green ${getAlertColor(alert.type, alert.isRead)}`}>
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        {getAlertIcon(alert.type)}
                        <div>
                            <CardTitle className="text-lg">{alert.title}</CardTitle>
                            <div className="flex items-center gap-2 mt-1">
                                <Badge variant={alert.type === 'danger' ? 'destructive' : alert.type === 'warning' ? 'secondary' : 'default'}>
                                    {alert.type === 'danger' ? 'Khẩn cấp' : alert.type === 'warning' ? 'Cảnh báo' : 'Thông tin'}
                                </Badge>
                                {!alert.isRead && (
                                    <Badge variant="outline" className="text-green-600 border-green-600">
                                        Mới
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onMarkAsRead(alert.id)}
                        className={alert.isRead ? 'text-muted-foreground' : ''}
                    >
                        {alert.isRead ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm">{alert.message}</p>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {new Date(alert.timestamp).toLocaleString('vi-VN')}
                </div>

                {alert.suggestions && alert.suggestions.length > 0 && (
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-medium">
                            <Lightbulb className="h-4 w-4 text-yellow-500" />
                            Gợi ý hành động:
                        </div>
                        <ul className="space-y-1">
                            {alert.suggestions.map((suggestion, index) => (
                                <li key={index} className="text-sm text-muted-foreground pl-4 border-l-2 border-primary/20">
                                    {suggestion}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                        Chi tiết
                    </Button>
                    {alert.type !== 'info' && (
                        <Button size="sm" className="flex-1">
                            Thực hiện
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}

export default function AlertsPage() {
    const [alerts, setAlerts] = useState<AlertData[]>(mockAlerts);
    const [activeTab, setActiveTab] = useState('all');
    const { toast } = useToast();

    const handleMarkAsRead = (id: string) => {
        setAlerts(prev => prev.map(alert =>
            alert.id === id ? { ...alert, isRead: !alert.isRead } : alert
        ));

        const alert = alerts.find(a => a.id === id);
        if (alert) {
            toast({
                description: alert.isRead ? 'Đánh dấu chưa đọc' : 'Đánh dấu đã đọc',
            });
        }
    };

    const handleMarkAllAsRead = () => {
        setAlerts(prev => prev.map(alert => ({ ...alert, isRead: true })));
        toast({
            title: 'Thành công',
            description: 'Đã đánh dấu tất cả cảnh báo là đã đọc',
        });
    };

    const filteredAlerts = alerts.filter(alert => {
        switch (activeTab) {
            case 'unread':
                return !alert.isRead;
            case 'danger':
                return alert.type === 'danger';
            case 'warning':
                return alert.type === 'warning';
            case 'info':
                return alert.type === 'info';
            default:
                return true;
        }
    });

    const unreadCount = alerts.filter(a => !a.isRead).length;
    const dangerCount = alerts.filter(a => a.type === 'danger').length;
    const warningCount = alerts.filter(a => a.type === 'warning').length;

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Cảnh báo & Thông báo</h1>
                    <p className="text-muted-foreground">
                        Theo dõi các cảnh báo và thông báo từ hệ thống IoT
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                        <Filter className="w-4 h-4 mr-2" />
                        Bộ lọc
                    </Button>
                    <Button onClick={handleMarkAllAsRead} size="sm">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Đánh dấu đã đọc
                    </Button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="shadow-green">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <Bell className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{alerts.length}</p>
                                <p className="text-xs text-muted-foreground">Tổng cảnh báo</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                                <WifiOff className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{unreadCount}</p>
                                <p className="text-xs text-muted-foreground">Chưa đọc</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                                <AlertTriangle className="h-5 w-5 text-red-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{dangerCount}</p>
                                <p className="text-xs text-muted-foreground">Khẩn cấp</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                                <Shield className="h-5 w-5 text-yellow-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{warningCount}</p>
                                <p className="text-xs text-muted-foreground">Cảnh báo</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Alert Summary */}
            {unreadCount > 0 && (
                <Alert className="border-yellow-200 bg-yellow-50">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                        <strong>Bạn có {unreadCount} cảnh báo chưa đọc.</strong> Hãy kiểm tra và thực hiện các hành động cần thiết.
                    </AlertDescription>
                </Alert>
            )}

            {/* Alerts List */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
                <TabsList className="grid w-full grid-cols-5">
                    <TabsTrigger value="all">
                        Tất cả ({alerts.length})
                    </TabsTrigger>
                    <TabsTrigger value="unread">
                        Chưa đọc ({unreadCount})
                    </TabsTrigger>
                    <TabsTrigger value="danger">
                        Khẩn cấp ({dangerCount})
                    </TabsTrigger>
                    <TabsTrigger value="warning">
                        Cảnh báo ({warningCount})
                    </TabsTrigger>
                    <TabsTrigger value="info">
                        Thông tin ({alerts.filter(a => a.type === 'info').length})
                    </TabsTrigger>
                </TabsList>

                <TabsContent value={activeTab} className="space-y-4">
                    {filteredAlerts.length === 0 ? (
                        <Card className="shadow-green">
                            <CardContent className="text-center py-12">
                                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                                <h3 className="text-lg font-medium mb-2">Không có cảnh báo</h3>
                                <p className="text-muted-foreground">
                                    {activeTab === 'unread'
                                        ? 'Tất cả cảnh báo đã được đọc'
                                        : 'Không có cảnh báo nào trong danh mục này'
                                    }
                                </p>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="grid gap-4">
                            {filteredAlerts
                                .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                                .map((alert) => (
                                    <AlertCard
                                        key={alert.id}
                                        alert={alert}
                                        onMarkAsRead={handleMarkAsRead}
                                    />
                                ))}
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
}
