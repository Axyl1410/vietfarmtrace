'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {
    BookOpen,
    Plus,
    Calendar,
    Droplets,
    Sprout,
    Package,
    Eye,
    Search,
    Filter
} from 'lucide-react';
import { mockActivityLogs, ActivityLog } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

export default function ActivityLogPage() {
    const [activities, setActivities] = useState<ActivityLog[]>(mockActivityLogs);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');
    const [newActivity, setNewActivity] = useState({
        activity: '',
        details: '',
        category: 'monitoring' as ActivityLog['category']
    });

    const { toast } = useToast();

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'irrigation':
                return <Droplets className="h-4 w-4 text-blue-500" />;
            case 'fertilizing':
                return <Sprout className="h-4 w-4 text-green-500" />;
            case 'harvesting':
                return <Package className="h-4 w-4 text-orange-500" />;
            case 'planting':
                return <BookOpen className="h-4 w-4 text-purple-500" />;
            default:
                return <Eye className="h-4 w-4 text-gray-500" />;
        }
    };

    const getCategoryColor = (category: string) => {
        switch (category) {
            case 'irrigation':
                return 'text-blue-600 bg-blue-50 border-blue-200';
            case 'fertilizing':
                return 'text-green-600 bg-green-50 border-green-200';
            case 'harvesting':
                return 'text-orange-600 bg-orange-50 border-orange-200';
            case 'planting':
                return 'text-purple-600 bg-purple-50 border-purple-200';
            default:
                return 'text-gray-600 bg-gray-50 border-gray-200';
        }
    };

    const getCategoryName = (category: string) => {
        switch (category) {
            case 'irrigation':
                return 'Tưới tiêu';
            case 'fertilizing':
                return 'Bón phân';
            case 'harvesting':
                return 'Thu hoạch';
            case 'planting':
                return 'Gieo trồng';
            default:
                return 'Giám sát';
        }
    };

    const handleAddActivity = () => {
        if (!newActivity.activity || !newActivity.details) {
            toast({
                title: 'Lỗi',
                description: 'Vui lòng điền đầy đủ thông tin',
                variant: 'destructive'
            });
            return;
        }

        const activity: ActivityLog = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            activity: newActivity.activity,
            details: newActivity.details,
            category: newActivity.category,
            farmId: 'farm1'
        };

        setActivities(prev => [activity, ...prev]);
        setNewActivity({
            activity: '',
            details: '',
            category: 'monitoring'
        });
        setIsDialogOpen(false);

        toast({
            title: 'Thành công',
            description: 'Đã thêm hoạt động vào nhật ký',
        });
    };

    const filteredActivities = activities.filter(activity => {
        const matchesSearch = activity.activity.toLowerCase().includes(searchTerm.toLowerCase()) ||
            activity.details.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'all' || activity.category === filterCategory;

        return matchesSearch && matchesCategory;
    });

    const activityStats = {
        total: activities.length,
        thisWeek: activities.filter(a => {
            const activityDate = new Date(a.date);
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return activityDate >= weekAgo;
        }).length,
        categories: activities.reduce((acc, activity) => {
            acc[activity.category] = (acc[activity.category] || 0) + 1;
            return acc;
        }, {} as Record<string, number>)
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Nhật ký canh tác</h1>
                    <p className="text-muted-foreground">
                        Ghi chú và theo dõi các hoạt động canh tác hàng ngày
                    </p>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="w-4 h-4 mr-2" />
                            Thêm hoạt động
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Thêm hoạt động mới</DialogTitle>
                            <DialogDescription>
                                Ghi lại hoạt động canh tác đã thực hiện
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="activity">Tên hoạt động</Label>
                                <Input
                                    id="activity"
                                    placeholder="Ví dụ: Tưới nước cho ruộng A"
                                    value={newActivity.activity}
                                    onChange={(e) => setNewActivity(prev => ({ ...prev, activity: e.target.value }))}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="category">Loại hoạt động</Label>
                                <Select
                                    value={newActivity.category}
                                    onValueChange={(value) => setNewActivity(prev => ({ ...prev, category: value as ActivityLog['category'] }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="planting">Gieo trồng</SelectItem>
                                        <SelectItem value="irrigation">Tưới tiêu</SelectItem>
                                        <SelectItem value="fertilizing">Bón phân</SelectItem>
                                        <SelectItem value="harvesting">Thu hoạch</SelectItem>
                                        <SelectItem value="monitoring">Giám sát</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="details">Chi tiết</Label>
                                <Textarea
                                    id="details"
                                    placeholder="Mô tả chi tiết về hoạt động..."
                                    value={newActivity.details}
                                    onChange={(e) => setNewActivity(prev => ({ ...prev, details: e.target.value }))}
                                    rows={3}
                                />
                            </div>

                            <div className="flex gap-2">
                                <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="flex-1">
                                    Hủy
                                </Button>
                                <Button onClick={handleAddActivity} className="flex-1">
                                    Lưu hoạt động
                                </Button>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="shadow-green">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <BookOpen className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{activityStats.total}</p>
                                <p className="text-xs text-muted-foreground">Tổng hoạt động</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                                <Calendar className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{activityStats.thisWeek}</p>
                                <p className="text-xs text-muted-foreground">Tuần này</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
                                <Droplets className="h-5 w-5 text-yellow-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{activityStats.categories.irrigation || 0}</p>
                                <p className="text-xs text-muted-foreground">Tưới tiêu</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                                <Sprout className="h-5 w-5 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{activityStats.categories.fertilizing || 0}</p>
                                <p className="text-xs text-muted-foreground">Bón phân</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <Card className="shadow-green">
                <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Tìm kiếm hoạt động..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <Select value={filterCategory} onValueChange={setFilterCategory}>
                            <SelectTrigger className="w-full md:w-48">
                                <Filter className="w-4 h-4 mr-2" />
                                <SelectValue placeholder="Lọc theo danh mục" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Tất cả</SelectItem>
                                <SelectItem value="planting">Gieo trồng</SelectItem>
                                <SelectItem value="irrigation">Tưới tiêu</SelectItem>
                                <SelectItem value="fertilizing">Bón phân</SelectItem>
                                <SelectItem value="harvesting">Thu hoạch</SelectItem>
                                <SelectItem value="monitoring">Giám sát</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Activities List */}
            <div className="space-y-4">
                {filteredActivities.length === 0 ? (
                    <Card className="shadow-green">
                        <CardContent className="text-center py-12">
                            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-lg font-medium mb-2">Không có hoạt động nào</h3>
                            <p className="text-muted-foreground mb-4">
                                {searchTerm || filterCategory !== 'all'
                                    ? 'Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc'
                                    : 'Bắt đầu ghi chú hoạt động canh tác đầu tiên của bạn'
                                }
                            </p>
                            <Button onClick={() => setIsDialogOpen(true)}>
                                <Plus className="w-4 h-4 mr-2" />
                                Thêm hoạt động
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-3">
                        {filteredActivities.map((activity) => (
                            <Card key={activity.id} className="shadow-green transition-all hover:shadow-green-lg">
                                <CardContent className="p-4">
                                    <div className="flex items-start gap-4">
                                        <div className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center ${getCategoryColor(activity.category)}`}>
                                            {getCategoryIcon(activity.category)}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <h3 className="font-medium">{activity.activity}</h3>
                                                    <p className="text-sm text-muted-foreground mt-1">{activity.details}</p>
                                                    <div className="flex items-center gap-2 mt-2">
                                                        <Badge variant="outline">
                                                            {getCategoryName(activity.category)}
                                                        </Badge>
                                                        <span className="text-xs text-muted-foreground">
                                                            {new Date(activity.date).toLocaleString('vi-VN')}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
