'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import {
    User,
    Building,
    Bell,
    Shield,
    Smartphone,
    Mail,
    Lock,
    Camera,
    Save,
    MapPin,
    Wheat,
    Award
} from 'lucide-react';
import { User as UserType, getUserFromStorage, saveUserToStorage } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';

export default function SettingsPage() {
    const [user, setUser] = useState<UserType | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        farmInfo: {
            name: '',
            area: 0,
            crops: [] as string[],
            location: ''
        },
        companyInfo: {
            name: '',
            industry: '',
            size: ''
        }
    });

    const [notifications, setNotifications] = useState({
        emailAlerts: true,
        smsAlerts: false,
        pushNotifications: true,
        weeklyReports: true,
        marketingEmails: false
    });

    const { toast } = useToast();

    useEffect(() => {
        const userData = getUserFromStorage();
        if (userData) {
            setUser(userData);
            setFormData({
                name: userData.name,
                email: userData.email,
                farmInfo: userData.farmInfo || {
                    name: '',
                    area: 0,
                    crops: [],
                    location: ''
                },
                companyInfo: userData.companyInfo || {
                    name: '',
                    industry: '',
                    size: ''
                }
            });
        }
    }, []);

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleNestedInputChange = (parent: string, field: string, value: string | number | string[]) => {
        setFormData(prev => ({
            ...prev,
            [parent]: {
                ...prev[parent as keyof typeof prev] as Record<string, unknown>,
                [field]: value
            }
        }));
    };

    const handleSaveProfile = async () => {
        if (!user) return;

        setIsLoading(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            const updatedUser: UserType = {
                ...user,
                name: formData.name,
                ...(user.role === 'farmer' ? { farmInfo: formData.farmInfo } : { companyInfo: formData.companyInfo })
            };

            saveUserToStorage(updatedUser);
            setUser(updatedUser);

            toast({
                title: 'Thành công',
                description: 'Thông tin cá nhân đã được cập nhật',
            });
        } catch {
            toast({
                title: 'Lỗi',
                description: 'Có lỗi xảy ra khi cập nhật thông tin',
                variant: 'destructive'
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleNotificationChange = (key: string, value: boolean) => {
        setNotifications(prev => ({ ...prev, [key]: value }));
        toast({
            description: `Đã ${value ? 'bật' : 'tắt'} thông báo`,
        });
    };

    if (!user) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in max-w-4xl">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Cài đặt tài khoản</h1>
                    <p className="text-muted-foreground">
                        Quản lý thông tin cá nhân và tùy chỉnh hệ thống
                    </p>
                </div>
                <Badge variant="secondary">
                    {user.role === 'farmer' ? 'Nông dân' : 'Doanh nghiệp'}
                </Badge>
            </div>

            <Tabs defaultValue="profile" className="space-y-6">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="profile">Hồ sơ</TabsTrigger>
                    <TabsTrigger value="notifications">Thông báo</TabsTrigger>
                    <TabsTrigger value="security">Bảo mật</TabsTrigger>
                    <TabsTrigger value="account">Tài khoản</TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="space-y-6">
                    {/* Profile Header */}
                    <Card className="shadow-green">
                        <CardContent className="p-6">
                            <div className="flex items-center gap-6">
                                <div className="relative">
                                    <Avatar className="w-24 h-24">
                                        <AvatarImage src={user.avatar} />
                                        <AvatarFallback className="bg-primary/10 text-primary text-2xl">
                                            {user.name.charAt(0).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="absolute bottom-0 right-0 rounded-full w-8 h-8 p-0"
                                    >
                                        <Camera className="w-4 h-4" />
                                    </Button>
                                </div>
                                <div className="flex-1">
                                    <h2 className="text-2xl font-bold">{user.name}</h2>
                                    <p className="text-muted-foreground flex items-center gap-2">
                                        <Mail className="w-4 h-4" />
                                        {user.email}
                                    </p>
                                    <div className="flex items-center gap-2 mt-2">
                                        {user.role === 'farmer' ? <Wheat className="w-4 h-4" /> : <Building className="w-4 h-4" />}
                                        <span className="text-sm">
                                            {user.role === 'farmer' ? 'Nông dân' : 'Doanh nghiệp'}
                                        </span>
                                        <Badge variant="outline" className="ml-2">
                                            Thành viên từ {new Date(user.createdAt).getFullYear()}
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Basic Information */}
                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Thông tin cơ bản
                            </CardTitle>
                            <CardDescription>Cập nhật thông tin cá nhân của bạn</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Họ và tên</Label>
                                    <Input
                                        id="name"
                                        value={formData.name}
                                        onChange={(e) => handleInputChange('name', e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={formData.email}
                                        disabled
                                        className="bg-muted"
                                    />
                                    <p className="text-xs text-muted-foreground">Email không thể thay đổi</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Role-specific Information */}
                    {user.role === 'farmer' ? (
                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Wheat className="h-5 w-5" />
                                    Thông tin nông trại
                                </CardTitle>
                                <CardDescription>Cập nhật thông tin về nông trại của bạn</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="farmName">Tên nông trại</Label>
                                        <Input
                                            id="farmName"
                                            value={formData.farmInfo.name}
                                            onChange={(e) => handleNestedInputChange('farmInfo', 'name', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="farmArea">Diện tích (hecta)</Label>
                                        <Input
                                            id="farmArea"
                                            type="number"
                                            step="0.1"
                                            value={formData.farmInfo.area}
                                            onChange={(e) => handleNestedInputChange('farmInfo', 'area', parseFloat(e.target.value) || 0)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="location">Địa điểm</Label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="location"
                                            value={formData.farmInfo.location}
                                            onChange={(e) => handleNestedInputChange('farmInfo', 'location', e.target.value)}
                                            className="pl-10"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="crops">Loại cây trồng</Label>
                                    <Textarea
                                        id="crops"
                                        placeholder="Lúa, Rau cải, Cà chua..."
                                        value={formData.farmInfo.crops.join(', ')}
                                        onChange={(e) => handleNestedInputChange('farmInfo', 'crops', e.target.value.split(',').map(crop => crop.trim()).filter(Boolean))}
                                        rows={3}
                                    />
                                    <p className="text-xs text-muted-foreground">Phân cách bằng dấu phẩy</p>
                                </div>
                            </CardContent>
                        </Card>
                    ) : (
                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Building className="h-5 w-5" />
                                    Thông tin doanh nghiệp
                                </CardTitle>
                                <CardDescription>Cập nhật thông tin về công ty của bạn</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="companyName">Tên công ty</Label>
                                        <Input
                                            id="companyName"
                                            value={formData.companyInfo.name}
                                            onChange={(e) => handleNestedInputChange('companyInfo', 'name', e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="industry">Lĩnh vực</Label>
                                        <Input
                                            id="industry"
                                            value={formData.companyInfo.industry}
                                            onChange={(e) => handleNestedInputChange('companyInfo', 'industry', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="companySize">Quy mô công ty</Label>
                                    <Input
                                        id="companySize"
                                        value={formData.companyInfo.size}
                                        onChange={(e) => handleNestedInputChange('companyInfo', 'size', e.target.value)}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Save Button */}
                    <div className="flex justify-end">
                        <Button onClick={handleSaveProfile} disabled={isLoading} className="min-w-32">
                            {isLoading ? (
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                            ) : (
                                <Save className="w-4 h-4 mr-2" />
                            )}
                            Lưu thay đổi
                        </Button>
                    </div>
                </TabsContent>

                <TabsContent value="notifications" className="space-y-6">
                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Bell className="h-5 w-5" />
                                Cài đặt thông báo
                            </CardTitle>
                            <CardDescription>Quản lý cách bạn nhận thông báo từ hệ thống</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-medium">Thông báo email</h4>
                                        <p className="text-sm text-muted-foreground">Nhận cảnh báo và thông tin quan trọng qua email</p>
                                    </div>
                                    <Switch
                                        checked={notifications.emailAlerts}
                                        onCheckedChange={(checked) => handleNotificationChange('emailAlerts', checked)}
                                    />
                                </div>

                                <Separator />

                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-medium">Thông báo SMS</h4>
                                        <p className="text-sm text-muted-foreground">Nhận cảnh báo khẩn cấp qua tin nhắn</p>
                                    </div>
                                    <Switch
                                        checked={notifications.smsAlerts}
                                        onCheckedChange={(checked) => handleNotificationChange('smsAlerts', checked)}
                                    />
                                </div>

                                <Separator />

                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-medium">Thông báo đẩy</h4>
                                        <p className="text-sm text-muted-foreground">Nhận thông báo trực tiếp trên trình duyệt</p>
                                    </div>
                                    <Switch
                                        checked={notifications.pushNotifications}
                                        onCheckedChange={(checked) => handleNotificationChange('pushNotifications', checked)}
                                    />
                                </div>

                                <Separator />

                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-medium">Báo cáo hàng tuần</h4>
                                        <p className="text-sm text-muted-foreground">Nhận tóm tắt hoạt động hàng tuần</p>
                                    </div>
                                    <Switch
                                        checked={notifications.weeklyReports}
                                        onCheckedChange={(checked) => handleNotificationChange('weeklyReports', checked)}
                                    />
                                </div>

                                <Separator />

                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-medium">Email marketing</h4>
                                        <p className="text-sm text-muted-foreground">Nhận thông tin về sản phẩm và ưu đãi mới</p>
                                    </div>
                                    <Switch
                                        checked={notifications.marketingEmails}
                                        onCheckedChange={(checked) => handleNotificationChange('marketingEmails', checked)}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="security" className="space-y-6">
                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Shield className="h-5 w-5" />
                                Bảo mật tài khoản
                            </CardTitle>
                            <CardDescription>Quản lý mật khẩu và bảo mật tài khoản</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="currentPassword">Mật khẩu hiện tại</Label>
                                    <Input id="currentPassword" type="password" />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="newPassword">Mật khẩu mới</Label>
                                    <Input id="newPassword" type="password" />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="confirmPassword">Xác nhận mật khẩu mới</Label>
                                    <Input id="confirmPassword" type="password" />
                                </div>

                                <Button variant="outline">
                                    <Lock className="w-4 h-4 mr-2" />
                                    Đổi mật khẩu
                                </Button>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h4 className="font-medium">Xác thực hai bước</h4>
                                <p className="text-sm text-muted-foreground">
                                    Thêm lớp bảo mật bổ sung cho tài khoản của bạn
                                </p>
                                <Button variant="outline">
                                    <Smartphone className="w-4 h-4 mr-2" />
                                    Cài đặt 2FA
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="account" className="space-y-6">
                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle>Thông tin tài khoản</CardTitle>
                            <CardDescription>Thông tin và trạng thái tài khoản của bạn</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label className="text-sm font-medium">ID tài khoản</Label>
                                    <p className="text-sm text-muted-foreground">{user.id}</p>
                                </div>
                                <div>
                                    <Label className="text-sm font-medium">Ngày tạo</Label>
                                    <p className="text-sm text-muted-foreground">
                                        {new Date(user.createdAt).toLocaleDateString('vi-VN')}
                                    </p>
                                </div>
                                <div>
                                    <Label className="text-sm font-medium">Vai trò</Label>
                                    <p className="text-sm text-muted-foreground">
                                        {user.role === 'farmer' ? 'Nông dân' : 'Doanh nghiệp'}
                                    </p>
                                </div>
                                <div>
                                    <Label className="text-sm font-medium">Trạng thái</Label>
                                    <Badge className="bg-green-100 text-green-800">
                                        <Award className="w-3 h-3 mr-1" />
                                        Hoạt động
                                    </Badge>
                                </div>
                            </div>

                            <Separator />

                            <div className="space-y-4">
                                <h4 className="font-medium text-red-600">Vùng nguy hiểm</h4>
                                <p className="text-sm text-muted-foreground">
                                    Những hành động này không thể hoàn tác. Hãy cân nhắc kỹ trước khi thực hiện.
                                </p>
                                <Button variant="destructive" className="w-fit">
                                    Xóa tài khoản
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
