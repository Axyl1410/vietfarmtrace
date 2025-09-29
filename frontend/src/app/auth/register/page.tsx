'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Mail, Lock, User, Building, MapPin, Wheat } from 'lucide-react';
import { mockRegister, saveUserToStorage, UserRole } from '@/lib/auth';
import { useToast } from '@/hooks/use-toast';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: '',
        name: '',
        role: 'farmer' as UserRole,
        farmName: '',
        farmArea: '',
        crops: '',
        location: '',
        companyName: '',
        industry: '',
        companySize: ''
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const router = useRouter();
    const { toast } = useToast();

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const validateForm = () => {
        if (!formData.email || !formData.password || !formData.name) {
            return 'Vui lòng nhập đầy đủ thông tin bắt buộc';
        }

        if (formData.password.length < 6) {
            return 'Mật khẩu phải có ít nhất 6 ký tự';
        }

        if (formData.password !== formData.confirmPassword) {
            return 'Mật khẩu xác nhận không khớp';
        }

        if (formData.role === 'farmer') {
            if (!formData.farmName || !formData.location) {
                return 'Vui lòng nhập thông tin nông trại';
            }
        } else {
            if (!formData.companyName || !formData.industry) {
                return 'Vui lòng nhập thông tin doanh nghiệp';
            }
        }

        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const validationError = validateForm();
        if (validationError) {
            setError(validationError);
            return;
        }

        setIsLoading(true);

        try {
            const userData = {
                email: formData.email,
                password: formData.password,
                name: formData.name,
                role: formData.role,
                ...(formData.role === 'farmer' ? {
                    farmInfo: {
                        name: formData.farmName,
                        area: parseFloat(formData.farmArea) || 0,
                        crops: formData.crops.split(',').map(crop => crop.trim()).filter(Boolean),
                        location: formData.location
                    }
                } : {
                    companyInfo: {
                        name: formData.companyName,
                        industry: formData.industry,
                        size: formData.companySize
                    }
                })
            };

            const user = await mockRegister(userData);
            saveUserToStorage(user);

            toast({
                title: 'Đăng ký thành công!',
                description: `Chào mừng ${user.name} đến với VietFarmTrace`,
            });

            router.push('/dashboard');
        } catch {
            setError('Có lỗi xảy ra trong quá trình đăng ký');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="w-full max-w-2xl shadow-green-lg">
                <CardHeader className="text-center space-y-4">
                    <div className="flex justify-center">
                        <Image
                            src="/logo.png"
                            alt="VietFarmTrace Logo"
                            width={80}
                            height={80}
                            className="rounded-lg"
                        />
                    </div>
                    <div>
                        <CardTitle className="text-2xl font-bold text-primary">Đăng ký VietFarmTrace</CardTitle>
                        <CardDescription className="text-muted-foreground mt-2">
                            Tạo tài khoản mới để bắt đầu sử dụng hệ thống
                        </CardDescription>
                    </div>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <Alert variant="destructive">
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}

                        {/* Basic Information */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Thông tin cơ bản</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Họ và tên *</Label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="name"
                                            placeholder="Nguyễn Văn A"
                                            value={formData.name}
                                            onChange={(e) => handleInputChange('name', e.target.value)}
                                            className="pl-10"
                                            disabled={isLoading}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email *</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="nguyen.van.a@example.com"
                                            value={formData.email}
                                            onChange={(e) => handleInputChange('email', e.target.value)}
                                            className="pl-10"
                                            disabled={isLoading}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="password">Mật khẩu *</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="password"
                                            type="password"
                                            placeholder="••••••••"
                                            value={formData.password}
                                            onChange={(e) => handleInputChange('password', e.target.value)}
                                            className="pl-10"
                                            disabled={isLoading}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="confirmPassword">Xác nhận mật khẩu *</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="confirmPassword"
                                            type="password"
                                            placeholder="••••••••"
                                            value={formData.confirmPassword}
                                            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                                            className="pl-10"
                                            disabled={isLoading}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Role Selection */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Vai trò</h3>
                            <RadioGroup
                                value={formData.role}
                                onValueChange={(value) => handleInputChange('role', value)}
                                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                            >
                                <div className="flex items-center space-x-2 border rounded-lg p-4 hover:bg-muted/50 cursor-pointer">
                                    <RadioGroupItem value="farmer" id="farmer" />
                                    <Label htmlFor="farmer" className="flex items-center cursor-pointer flex-1">
                                        <Wheat className="mr-2 h-5 w-5 text-primary" />
                                        <div>
                                            <div className="font-medium">Nông dân</div>
                                            <div className="text-sm text-muted-foreground">Quản lý nông trại và cây trồng</div>
                                        </div>
                                    </Label>
                                </div>

                                <div className="flex items-center space-x-2 border rounded-lg p-4 hover:bg-muted/50 cursor-pointer">
                                    <RadioGroupItem value="enterprise" id="enterprise" />
                                    <Label htmlFor="enterprise" className="flex items-center cursor-pointer flex-1">
                                        <Building className="mr-2 h-5 w-5 text-primary" />
                                        <div>
                                            <div className="font-medium">Doanh nghiệp</div>
                                            <div className="text-sm text-muted-foreground">Thu mua và quản lý chuỗi cung ứng</div>
                                        </div>
                                    </Label>
                                </div>
                            </RadioGroup>
                        </div>

                        {/* Role-specific Information */}
                        {formData.role === 'farmer' ? (
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">Thông tin nông trại</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="farmName">Tên nông trại *</Label>
                                        <Input
                                            id="farmName"
                                            placeholder="Nông trại Xanh"
                                            value={formData.farmName}
                                            onChange={(e) => handleInputChange('farmName', e.target.value)}
                                            disabled={isLoading}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="farmArea">Diện tích (hecta)</Label>
                                        <Input
                                            id="farmArea"
                                            type="number"
                                            step="0.1"
                                            placeholder="5.2"
                                            value={formData.farmArea}
                                            onChange={(e) => handleInputChange('farmArea', e.target.value)}
                                            disabled={isLoading}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="location">Địa điểm *</Label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="location"
                                            placeholder="Đồng Tháp, Việt Nam"
                                            value={formData.location}
                                            onChange={(e) => handleInputChange('location', e.target.value)}
                                            className="pl-10"
                                            disabled={isLoading}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="crops">Loại cây trồng</Label>
                                    <Textarea
                                        id="crops"
                                        placeholder="Lúa, Rau cải, Cà chua (phân cách bằng dấu phẩy)"
                                        value={formData.crops}
                                        onChange={(e) => handleInputChange('crops', e.target.value)}
                                        disabled={isLoading}
                                        rows={3}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">Thông tin doanh nghiệp</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="companyName">Tên công ty *</Label>
                                        <Input
                                            id="companyName"
                                            placeholder="Công ty TNHH ABC"
                                            value={formData.companyName}
                                            onChange={(e) => handleInputChange('companyName', e.target.value)}
                                            disabled={isLoading}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="industry">Lĩnh vực *</Label>
                                        <Input
                                            id="industry"
                                            placeholder="Nông nghiệp, Thu mua nông sản"
                                            value={formData.industry}
                                            onChange={(e) => handleInputChange('industry', e.target.value)}
                                            disabled={isLoading}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="companySize">Quy mô công ty</Label>
                                    <Input
                                        id="companySize"
                                        placeholder="50-100 nhân viên"
                                        value={formData.companySize}
                                        onChange={(e) => handleInputChange('companySize', e.target.value)}
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>
                        )}

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Đang đăng ký...
                                </>
                            ) : (
                                'Đăng ký'
                            )}
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-muted-foreground">
                            Đã có tài khoản?{' '}
                            <Link
                                href="/auth/login"
                                className="text-primary hover:underline font-medium"
                            >
                                Đăng nhập ngay
                            </Link>
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
