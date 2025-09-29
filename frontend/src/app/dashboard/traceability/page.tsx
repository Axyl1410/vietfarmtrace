'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
    Building,
    QrCode,
    MapPin,
    Calendar,
    User,
    Truck,
    Package,
    Shield,
    CheckCircle,
    AlertTriangle,
    Clock,
    Download,
    Search,
    ExternalLink,
    Link as LinkIcon,
    Award,
    FileText,
    Eye,
    Hash,
    Globe,
    Zap
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface TraceabilityRecord {
    id: string;
    productId: string;
    productName: string;
    batchNumber: string;
    qrCode: string;
    status: 'active' | 'completed' | 'recalled';

    // Farm Info
    farmId: string;
    farmName: string;
    farmerName: string;
    farmLocation: string;

    // Product Journey
    plantingDate: string;
    harvestDate: string;
    processingDate?: string;
    packagingDate?: string;
    shippingDate?: string;
    deliveryDate?: string;

    // Quality & Certifications
    qualityScore: number;
    certifications: string[];

    // Blockchain
    blockchainHash: string;
    blockNumber: number;
    transactionHashes: string[];

    // Supply Chain Steps
    supplyChainSteps: {
        step: string;
        date: string;
        location: string;
        responsible: string;
        status: 'completed' | 'in_progress' | 'pending';
        details: string;
        documents: string[];
        blockchainHash?: string;
    }[];

    // Documents & Certificates
    documents: {
        type: string;
        name: string;
        url: string;
        uploadDate: string;
        verified: boolean;
    }[];
}

const mockTraceabilityRecords: TraceabilityRecord[] = [
    {
        id: '1',
        productId: 'VFT-001',
        productName: 'Cà chua cherry hữu cơ',
        batchNumber: 'VFT-2024-001',
        qrCode: 'https://vietfarmtrace.com/trace/VFT-2024-001',
        status: 'completed',

        farmId: 'farm1',
        farmName: 'Nông trại Xanh',
        farmerName: 'Nguyễn Văn A',
        farmLocation: 'Đồng Tháp, Việt Nam',

        plantingDate: '2024-01-15',
        harvestDate: '2024-03-20',
        processingDate: '2024-03-21',
        packagingDate: '2024-03-22',
        shippingDate: '2024-03-23',
        deliveryDate: '2024-03-24',

        qualityScore: 95,
        certifications: ['VietGAP', 'Organic', 'HACCP'],

        blockchainHash: '0x1234567890abcdef1234567890abcdef12345678',
        blockNumber: 1234567,
        transactionHashes: [
            '0xabc123def456ghi789jkl012mno345pqr678stu901',
            '0xvwx234yza567bcd890efg123hij456klm789nop012',
            '0xqrs345tuv678wxy901zab234cde567fgh890ijk123'
        ],

        supplyChainSteps: [
            {
                step: 'Gieo trồng',
                date: '2024-01-15',
                location: 'Ruộng A - Nông trại Xanh',
                responsible: 'Nguyễn Văn A',
                status: 'completed',
                details: 'Gieo hạt cà chua cherry organic tại ruộng A với hệ thống IoT theo dõi',
                documents: ['Giấy chứng nhận hạt giống', 'Báo cáo đất'],
                blockchainHash: '0xabc123...def456'
            },
            {
                step: 'Chăm sóc & Tưới tiêu',
                date: '2024-02-10',
                location: 'Ruộng A - Nông trại Xanh',
                responsible: 'Nguyễn Văn A',
                status: 'completed',
                details: 'Sử dụng phân bón hữu cơ và hệ thống tưới nhỏ giọt IoT',
                documents: ['Nhật ký chăm sóc', 'Báo cáo phân bón'],
                blockchainHash: '0xghi789...jkl012'
            },
            {
                step: 'Thu hoạch',
                date: '2024-03-20',
                location: 'Ruộng A - Nông trại Xanh',
                responsible: 'Nguyễn Văn A',
                status: 'completed',
                details: 'Thu hoạch 500kg cà chua cherry đạt tiêu chuẩn organic',
                documents: ['Báo cáo thu hoạch', 'Kiểm tra chất lượng'],
                blockchainHash: '0xmno345...pqr678'
            },
            {
                step: 'Sơ chế & Đóng gói',
                date: '2024-03-22',
                location: 'Nhà máy Agri-Tech',
                responsible: 'Công ty Agri-Tech',
                status: 'completed',
                details: 'Làm sạch, phân loại và đóng gói theo tiêu chuẩn xuất khẩu',
                documents: ['Chứng nhận chất lượng', 'Nhãn sản phẩm'],
                blockchainHash: '0xstu901...vwx234'
            },
            {
                step: 'Vận chuyển',
                date: '2024-03-23',
                location: 'Kho VietFarmTrace',
                responsible: 'VietFarmTrace Logistics',
                status: 'completed',
                details: 'Vận chuyển bằng xe tải lạnh, nhiệt độ 2-4°C',
                documents: ['Hóa đơn vận chuyển', 'Báo cáo nhiệt độ'],
                blockchainHash: '0xyza567...bcd890'
            },
            {
                step: 'Giao hàng',
                date: '2024-03-24',
                location: 'BigC Thảo Điền, TP.HCM',
                responsible: 'BigC',
                status: 'completed',
                details: 'Giao hàng thành công đến siêu thị, kiểm tra chất lượng OK',
                documents: ['Biên bản giao nhận', 'Kiểm tra cuối'],
                blockchainHash: '0xefg123...hij456'
            }
        ],

        documents: [
            {
                type: 'certificate',
                name: 'Chứng nhận VietGAP',
                url: '/docs/vietgap-cert.pdf',
                uploadDate: '2024-01-10',
                verified: true
            },
            {
                type: 'certificate',
                name: 'Chứng nhận Organic',
                url: '/docs/organic-cert.pdf',
                uploadDate: '2024-01-10',
                verified: true
            },
            {
                type: 'report',
                name: 'Báo cáo chất lượng đất',
                url: '/docs/soil-report.pdf',
                uploadDate: '2024-01-15',
                verified: true
            },
            {
                type: 'report',
                name: 'Báo cáo thu hoạch',
                url: '/docs/harvest-report.pdf',
                uploadDate: '2024-03-20',
                verified: true
            }
        ]
    },
    {
        id: '2',
        productId: 'VFT-002',
        productName: 'Lúa hữu cơ ST25',
        batchNumber: 'VFT-2024-002',
        qrCode: 'https://vietfarmtrace.com/trace/VFT-2024-002',
        status: 'active',

        farmId: 'farm2',
        farmName: 'Nông trại Hữu Cơ Miền Tây',
        farmerName: 'Trần Thị B',
        farmLocation: 'An Giang, Việt Nam',

        plantingDate: '2024-02-01',
        harvestDate: '2024-05-15',
        processingDate: '2024-05-16',

        qualityScore: 88,
        certifications: ['Organic', 'GlobalGAP'],

        blockchainHash: '0xfedcba0987654321fedcba0987654321fedcba09',
        blockNumber: 1234568,
        transactionHashes: [
            '0xdef456ghi789jkl012mno345pqr678stu901vwx234'
        ],

        supplyChainSteps: [
            {
                step: 'Gieo trồng',
                date: '2024-02-01',
                location: 'Ruộng B1 - Nông trại Hữu Cơ Miền Tây',
                responsible: 'Trần Thị B',
                status: 'completed',
                details: 'Gieo giống lúa ST25 hữu cơ trên diện tích 3 hecta',
                documents: ['Giấy chứng nhận giống', 'Báo cáo đất'],
                blockchainHash: '0xdef456...ghi789'
            },
            {
                step: 'Chăm sóc',
                date: '2024-03-15',
                location: 'Ruộng B1 - Nông trại Hữu Cơ Miền Tây',
                responsible: 'Trần Thị B',
                status: 'completed',
                details: 'Bón phân hữu cơ và kiểm soát sâu bệnh bằng phương pháp sinh học',
                documents: ['Nhật ký chăm sóc'],
                blockchainHash: '0xjkl012...mno345'
            },
            {
                step: 'Thu hoạch',
                date: '2024-05-15',
                location: 'Ruộng B1 - Nông trại Hữu Cơ Miền Tây',
                responsible: 'Trần Thị B',
                status: 'in_progress',
                details: 'Đang thu hoạch, dự kiến 15 tấn lúa',
                documents: [],
            },
            {
                step: 'Sấy & Xay xát',
                date: '2024-05-16',
                location: 'Xưởng chế biến',
                responsible: 'Trần Thị B',
                status: 'pending',
                details: 'Sấy và xay xát thành gạo thành phẩm',
                documents: [],
            }
        ],

        documents: [
            {
                type: 'certificate',
                name: 'Chứng nhận Organic',
                url: '/docs/organic-cert-2.pdf',
                uploadDate: '2024-01-20',
                verified: true
            },
            {
                type: 'certificate',
                name: 'Chứng nhận GlobalGAP',
                url: '/docs/globalgap-cert.pdf',
                uploadDate: '2024-01-20',
                verified: true
            }
        ]
    }
];

export default function TraceabilityPage() {
    const [selectedRecord, setSelectedRecord] = useState<TraceabilityRecord | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStatus, setSelectedStatus] = useState<string>('all');

    const filteredRecords = mockTraceabilityRecords.filter(record => {
        const matchesSearch = record.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            record.batchNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
            record.farmName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = selectedStatus === 'all' || record.status === selectedStatus;
        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'bg-green-500';
            case 'active': return 'bg-blue-500';
            case 'recalled': return 'bg-red-500';
            default: return 'bg-gray-500';
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'completed': return 'Hoàn thành';
            case 'active': return 'Đang thực hiện';
            case 'recalled': return 'Thu hồi';
            default: return 'Không xác định';
        }
    };

    const getStepStatusIcon = (status: string) => {
        switch (status) {
            case 'completed': return <CheckCircle className="h-4 w-4 text-green-600" />;
            case 'in_progress': return <Clock className="h-4 w-4 text-blue-600" />;
            case 'pending': return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
            default: return <CheckCircle className="h-4 w-4 text-gray-400" />;
        }
    };

    const generateQRCode = (record: TraceabilityRecord) => {
        // In real app, this would generate actual QR code based on record data
        console.log('Generating QR code for:', record.productName);
        return `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCI+PHJlY3Qgd2lkdGg9IjIwMCIgaGVpZ2h0PSIyMDAiIGZpbGw9IndoaXRlIi8+PHRleHQgeD0iMTAwIiB5PSIxMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGRvbWluYW50LWJhc2VsaW5lPSJjZW50cmFsIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiPkdUIGThu61uIOKBnGFpIGPhuod9YTwvdGV4dD48L3N2Zz4=`;
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <Building className="h-8 w-8 text-primary" />
                        Truy xuất nguồn gốc
                    </h1>
                    <p className="text-muted-foreground">
                        Blockchain đảm bảo minh bạch toàn bộ chuỗi cung ứng nông sản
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
                        <CardTitle className="text-sm font-medium">Tổng sản phẩm</CardTitle>
                        <Package className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{mockTraceabilityRecords.length}</div>
                        <p className="text-xs text-muted-foreground">
                            Đang theo dõi
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Hoàn thành</CardTitle>
                        <CheckCircle className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                            {mockTraceabilityRecords.filter(r => r.status === 'completed').length}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Giao hàng thành công
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Blockchain TXs</CardTitle>
                        <Zap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {mockTraceabilityRecords.reduce((acc, curr) => acc + curr.transactionHashes.length, 0)}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Giao dịch đã xác thực
                        </p>
                    </CardContent>
                </Card>

                <Card className="shadow-green">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Độ tin cậy</CardTitle>
                        <Shield className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">99.9%</div>
                        <p className="text-xs text-muted-foreground">
                            Tỷ lệ xác thực blockchain
                        </p>
                    </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="products" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="products">Sản phẩm</TabsTrigger>
                    <TabsTrigger value="trace">Chi tiết truy xuất</TabsTrigger>
                    <TabsTrigger value="blockchain">Blockchain</TabsTrigger>
                    <TabsTrigger value="analytics">Phân tích</TabsTrigger>
                </TabsList>

                <TabsContent value="products" className="space-y-4">
                    {/* Filters */}
                    <Card className="shadow-green">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Search className="h-5 w-5" />
                                Tìm kiếm sản phẩm
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="search">Tìm kiếm</Label>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="search"
                                            placeholder="Tên sản phẩm, mã lô, nông trại..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="pl-10"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="status-select">Trạng thái</Label>
                                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Chọn trạng thái" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Tất cả</SelectItem>
                                            <SelectItem value="active">Đang thực hiện</SelectItem>
                                            <SelectItem value="completed">Hoàn thành</SelectItem>
                                            <SelectItem value="recalled">Thu hồi</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Products List */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {filteredRecords.map((record) => (
                            <Card key={record.id} className="shadow-green hover:shadow-lg transition-shadow cursor-pointer"
                                onClick={() => setSelectedRecord(record)}>
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <CardTitle className="text-lg">{record.productName}</CardTitle>
                                            <CardDescription className="flex items-center gap-2">
                                                <Package className="h-4 w-4" />
                                                {record.batchNumber}
                                            </CardDescription>
                                        </div>
                                        <div className={`w-3 h-3 rounded-full ${getStatusColor(record.status)}`} />
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <Label className="text-muted-foreground">Nông trại</Label>
                                            <div className="font-medium">{record.farmName}</div>
                                        </div>
                                        <div>
                                            <Label className="text-muted-foreground">Nông dân</Label>
                                            <div className="font-medium">{record.farmerName}</div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4 text-muted-foreground" />
                                            <span>{record.farmLocation}</span>
                                        </div>
                                        <Badge variant="outline">
                                            {getStatusText(record.status)}
                                        </Badge>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-sm text-muted-foreground">Chất lượng</Label>
                                            <div className="text-lg font-bold">{record.qualityScore}/100</div>
                                        </div>
                                        <div className="flex flex-wrap gap-1">
                                            {record.certifications.slice(0, 2).map((cert) => (
                                                <Badge key={cert} variant="secondary" className="text-xs">
                                                    <Award className="h-3 w-3 mr-1" />
                                                    {cert}
                                                </Badge>
                                            ))}
                                            {record.certifications.length > 2 && (
                                                <Badge variant="outline" className="text-xs">
                                                    +{record.certifications.length - 2}
                                                </Badge>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Calendar className="h-3 w-3" />
                                            Gieo: {new Date(record.plantingDate).toLocaleDateString('vi-VN')}
                                        </div>
                                        {record.deliveryDate && (
                                            <div className="flex items-center gap-1">
                                                <Truck className="h-3 w-3" />
                                                Giao: {new Date(record.deliveryDate).toLocaleDateString('vi-VN')}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2 pt-2 border-t">
                                        <Button variant="outline" size="sm" className="flex-1">
                                            <QrCode className="h-4 w-4 mr-2" />
                                            QR Code
                                        </Button>
                                        <Button variant="outline" size="sm" className="flex-1">
                                            <Eye className="h-4 w-4 mr-2" />
                                            Chi tiết
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="trace" className="space-y-4">
                    {selectedRecord ? (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Product Info */}
                            <Card className="shadow-green">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Package className="h-5 w-5" />
                                        Thông tin sản phẩm
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <Label className="text-sm text-muted-foreground">Tên sản phẩm</Label>
                                        <div className="font-medium">{selectedRecord.productName}</div>
                                    </div>

                                    <div>
                                        <Label className="text-sm text-muted-foreground">Mã lô sản xuất</Label>
                                        <div className="font-medium">{selectedRecord.batchNumber}</div>
                                    </div>

                                    <div>
                                        <Label className="text-sm text-muted-foreground">Nông trại</Label>
                                        <div className="font-medium">{selectedRecord.farmName}</div>
                                        <div className="text-sm text-muted-foreground">{selectedRecord.farmerName}</div>
                                    </div>

                                    <div>
                                        <Label className="text-sm text-muted-foreground">Vị trí</Label>
                                        <div className="font-medium flex items-center gap-1">
                                            <MapPin className="h-4 w-4" />
                                            {selectedRecord.farmLocation}
                                        </div>
                                    </div>

                                    <div>
                                        <Label className="text-sm text-muted-foreground">Điểm chất lượng</Label>
                                        <div className="flex items-center gap-2">
                                            <div className="text-2xl font-bold">{selectedRecord.qualityScore}</div>
                                            <Progress value={selectedRecord.qualityScore} className="flex-1 h-2" />
                                        </div>
                                    </div>

                                    <div>
                                        <Label className="text-sm text-muted-foreground">Chứng nhận</Label>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {selectedRecord.certifications.map((cert) => (
                                                <Badge key={cert} variant="secondary">
                                                    <Award className="h-3 w-3 mr-1" />
                                                    {cert}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="text-center">
                                        <Label className="text-sm text-muted-foreground">QR Code truy xuất</Label>
                                        <div className="mt-2 p-4 border rounded-lg bg-white">
                                            <Image
                                                src={generateQRCode(selectedRecord)}
                                                alt="QR Code"
                                                width={128}
                                                height={128}
                                                className="w-32 h-32 mx-auto"
                                            />
                                        </div>
                                        <div className="mt-2 text-xs text-muted-foreground break-all">
                                            {selectedRecord.qrCode}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Supply Chain Journey */}
                            <div className="lg:col-span-2 space-y-4">
                                <Card className="shadow-green">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Truck className="h-5 w-5" />
                                            Hành trình chuỗi cung ứng
                                        </CardTitle>
                                        <CardDescription>
                                            Theo dõi từng bước trong quá trình sản xuất và phân phối
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {selectedRecord.supplyChainSteps.map((step, index) => (
                                                <div key={index} className="flex gap-4">
                                                    <div className="flex flex-col items-center">
                                                        {getStepStatusIcon(step.status)}
                                                        {index < selectedRecord.supplyChainSteps.length - 1 && (
                                                            <div className="w-px h-12 bg-border mt-2" />
                                                        )}
                                                    </div>
                                                    <div className="flex-1 pb-4">
                                                        <div className="flex items-center justify-between mb-2">
                                                            <h4 className="font-medium">{step.step}</h4>
                                                            <Badge variant="outline" className="text-xs">
                                                                <Calendar className="h-3 w-3 mr-1" />
                                                                {new Date(step.date).toLocaleDateString('vi-VN')}
                                                            </Badge>
                                                        </div>
                                                        <p className="text-sm text-muted-foreground mb-2">
                                                            {step.details}
                                                        </p>
                                                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                                            <div className="flex items-center gap-1">
                                                                <MapPin className="h-3 w-3" />
                                                                {step.location}
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <User className="h-3 w-3" />
                                                                {step.responsible}
                                                            </div>
                                                        </div>
                                                        {step.documents.length > 0 && (
                                                            <div className="flex flex-wrap gap-1 mt-2">
                                                                {step.documents.map((doc, docIndex) => (
                                                                    <Badge key={docIndex} variant="outline" className="text-xs">
                                                                        <FileText className="h-3 w-3 mr-1" />
                                                                        {doc}
                                                                    </Badge>
                                                                ))}
                                                            </div>
                                                        )}
                                                        {step.blockchainHash && (
                                                            <div className="mt-2 text-xs text-muted-foreground">
                                                                <Hash className="inline h-3 w-3 mr-1" />
                                                                Blockchain: {step.blockchainHash}
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Documents */}
                                <Card className="shadow-green">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <FileText className="h-5 w-5" />
                                            Tài liệu & Chứng nhận
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                            {selectedRecord.documents.map((doc, index) => (
                                                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                                                    <div className="flex items-center gap-3">
                                                        <FileText className="h-5 w-5 text-muted-foreground" />
                                                        <div>
                                                            <div className="font-medium text-sm">{doc.name}</div>
                                                            <div className="text-xs text-muted-foreground">
                                                                {new Date(doc.uploadDate).toLocaleDateString('vi-VN')}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        {doc.verified && (
                                                            <CheckCircle className="h-4 w-4 text-green-600" />
                                                        )}
                                                        <Button variant="ghost" size="sm">
                                                            <ExternalLink className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    ) : (
                        <Card className="shadow-green">
                            <CardContent className="flex items-center justify-center h-64">
                                <div className="text-center">
                                    <Eye className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                    <p className="text-muted-foreground">
                                        Chọn một sản phẩm để xem chi tiết truy xuất
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </TabsContent>

                <TabsContent value="blockchain" className="space-y-4">
                    {selectedRecord ? (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card className="shadow-green">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <LinkIcon className="h-5 w-5" />
                                        Thông tin Blockchain
                                    </CardTitle>
                                    <CardDescription>
                                        Chi tiết xác thực trên blockchain
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <Label className="text-sm text-muted-foreground">Block Number</Label>
                                        <div className="font-mono text-sm">{selectedRecord.blockNumber}</div>
                                    </div>

                                    <div>
                                        <Label className="text-sm text-muted-foreground">Block Hash</Label>
                                        <div className="font-mono text-xs break-all p-2 bg-muted rounded">
                                            {selectedRecord.blockchainHash}
                                        </div>
                                    </div>

                                    <Separator />

                                    <div>
                                        <Label className="text-sm text-muted-foreground">Transaction Hashes</Label>
                                        <div className="space-y-2 mt-2">
                                            {selectedRecord.transactionHashes.map((hash, index) => (
                                                <div key={index} className="flex items-center gap-2">
                                                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold">
                                                        {index + 1}
                                                    </div>
                                                    <div className="font-mono text-xs break-all flex-1 p-2 bg-muted rounded">
                                                        {hash}
                                                    </div>
                                                    <Button variant="ghost" size="sm">
                                                        <ExternalLink className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <Label className="text-sm text-muted-foreground">Trạng thái xác thực</Label>
                                            <div className="flex items-center gap-2 mt-1">
                                                <CheckCircle className="h-4 w-4 text-green-600" />
                                                <span className="text-sm font-medium">Đã xác thực</span>
                                            </div>
                                        </div>
                                        <Button variant="outline" size="sm">
                                            <Globe className="h-4 w-4 mr-2" />
                                            Xem trên Explorer
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="shadow-green">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Zap className="h-5 w-5" />
                                        Timeline Blockchain
                                    </CardTitle>
                                    <CardDescription>
                                        Lịch sử giao dịch theo thời gian
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {selectedRecord.supplyChainSteps
                                            .filter(step => step.blockchainHash)
                                            .map((step, index) => (
                                                <div key={index} className="flex gap-4">
                                                    <div className="flex flex-col items-center">
                                                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                                            <Zap className="h-4 w-4 text-primary-foreground" />
                                                        </div>
                                                        {index < selectedRecord.supplyChainSteps.filter(s => s.blockchainHash).length - 1 && (
                                                            <div className="w-px h-8 bg-border mt-2" />
                                                        )}
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex items-center justify-between mb-1">
                                                            <span className="font-medium text-sm">{step.step}</span>
                                                            <Badge variant="outline" className="text-xs">
                                                                {new Date(step.date).toLocaleDateString('vi-VN')}
                                                            </Badge>
                                                        </div>
                                                        <div className="text-xs text-muted-foreground mb-2">
                                                            Hash: {step.blockchainHash}
                                                        </div>
                                                        <div className="text-sm text-muted-foreground">
                                                            {step.details}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    ) : (
                        <Card className="shadow-green">
                            <CardContent className="flex items-center justify-center h-64">
                                <div className="text-center">
                                    <LinkIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                    <p className="text-muted-foreground">
                                        Chọn một sản phẩm để xem thông tin blockchain
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </TabsContent>

                <TabsContent value="analytics" className="space-y-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle>Xu hướng truy xuất</CardTitle>
                                <CardDescription>Số lượng sản phẩm được truy xuất theo thời gian</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <AreaChart data={[
                                        { month: 'Jan', products: 45, scans: 1200 },
                                        { month: 'Feb', products: 52, scans: 1350 },
                                        { month: 'Mar', products: 48, scans: 1280 },
                                        { month: 'Apr', products: 61, scans: 1450 },
                                        { month: 'May', products: 55, scans: 1380 },
                                        { month: 'Jun', products: 67, scans: 1520 }
                                    ]}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(46, 125, 50, 0.1)" />
                                        <XAxis dataKey="month" />
                                        <YAxis />
                                        <Tooltip />
                                        <Area
                                            type="monotone"
                                            dataKey="products"
                                            stroke="#2E7D32"
                                            fill="#2E7D32"
                                            fillOpacity={0.3}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>

                        <Card className="shadow-green">
                            <CardHeader>
                                <CardTitle>Thống kê blockchain</CardTitle>
                                <CardDescription>Hiệu suất và độ tin cậy của hệ thống</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-green-600">99.9%</div>
                                            <div className="text-sm text-muted-foreground">Uptime</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-2xl font-bold text-blue-600">2.3s</div>
                                            <div className="text-sm text-muted-foreground">Avg. confirmation</div>
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="space-y-3">
                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span>Giao dịch thành công</span>
                                                <span className="font-bold">100%</span>
                                            </div>
                                            <Progress value={100} className="h-2" />
                                        </div>

                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span>Blocks đã tạo</span>
                                                <span className="font-bold">1,234,567</span>
                                            </div>
                                            <Progress value={95} className="h-2" />
                                        </div>

                                        <div>
                                            <div className="flex justify-between text-sm mb-1">
                                                <span>Nodes đang hoạt động</span>
                                                <span className="font-bold">24/25</span>
                                            </div>
                                            <Progress value={96} className="h-2" />
                                        </div>
                                    </div>

                                    <Separator />

                                    <div className="text-center">
                                        <Button variant="outline" size="sm">
                                            <Globe className="h-4 w-4 mr-2" />
                                            Xem Network Stats
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="shadow-green lg:col-span-2">
                            <CardHeader>
                                <CardTitle>Phân bố sản phẩm theo trạng thái</CardTitle>
                                <CardDescription>Tổng quan trạng thái các sản phẩm trong hệ thống</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-green-600">
                                            {mockTraceabilityRecords.filter(r => r.status === 'completed').length}
                                        </div>
                                        <div className="text-sm text-muted-foreground">Hoàn thành</div>
                                        <Progress
                                            value={(mockTraceabilityRecords.filter(r => r.status === 'completed').length / mockTraceabilityRecords.length) * 100}
                                            className="mt-2"
                                        />
                                    </div>

                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-blue-600">
                                            {mockTraceabilityRecords.filter(r => r.status === 'active').length}
                                        </div>
                                        <div className="text-sm text-muted-foreground">Đang thực hiện</div>
                                        <Progress
                                            value={(mockTraceabilityRecords.filter(r => r.status === 'active').length / mockTraceabilityRecords.length) * 100}
                                            className="mt-2"
                                        />
                                    </div>

                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-red-600">
                                            {mockTraceabilityRecords.filter(r => r.status === 'recalled').length}
                                        </div>
                                        <div className="text-sm text-muted-foreground">Thu hồi</div>
                                        <Progress
                                            value={(mockTraceabilityRecords.filter(r => r.status === 'recalled').length / mockTraceabilityRecords.length) * 100}
                                            className="mt-2"
                                        />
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
