// Mock data for VietFarmTrace application

export interface IoTSensorData {
    id: string;
    timestamp: string;
    soilMoisture: number; // %
    temperature: number; // °C
    humidity: number; // %
    lightIntensity: number; // lux
    ph: number;
    nutrients: {
        nitrogen: number;
        phosphorus: number;
        potassium: number;
    };
    location: {
        lat: number;
        lng: number;
        fieldName: string;
    };
}

export interface AlertData {
    id: string;
    type: 'warning' | 'danger' | 'info';
    title: string;
    message: string;
    timestamp: string;
    isRead: boolean;
    farmId?: string;
    suggestions?: string[];
}

export interface DeviceControl {
    id: string;
    name: string;
    type: 'irrigation' | 'fan' | 'fertilizer' | 'pesticide';
    status: 'on' | 'off' | 'scheduled';
    lastUpdated: string;
    schedule?: {
        time: string;
        duration: number; // minutes
        repeat: string;
    };
}

export interface ActivityLog {
    id: string;
    date: string;
    activity: string;
    details: string;
    category: 'planting' | 'irrigation' | 'fertilizing' | 'harvesting' | 'monitoring';
    farmId: string;
}

export interface Farm {
    id: string;
    name: string;
    farmerId: string;
    area: number;
    crops: string[];
    location: string;
    coordinates: { lat: number; lng: number };
    qualityScore: number;
    certifications: string[];
    lastHarvest?: string;
    nextHarvest?: string;
}

export interface SupplierRating {
    farmId: string;
    farmerName: string;
    farmName: string;
    qualityScore: number;
    reliabilityScore: number;
    overallRating: number;
    totalOrders: number;
    lastDelivery: string;
    certifications: string[];
}

// Mock IoT Data
export const mockIoTData: IoTSensorData[] = [
    {
        id: '1',
        timestamp: new Date().toISOString(),
        soilMoisture: 65,
        temperature: 28.5,
        humidity: 72,
        lightIntensity: 45000,
        ph: 6.8,
        nutrients: { nitrogen: 85, phosphorus: 42, potassium: 78 },
        location: { lat: 10.762622, lng: 106.660172, fieldName: 'Ruộng A' }
    },
    {
        id: '2',
        timestamp: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        soilMoisture: 58,
        temperature: 29.2,
        humidity: 68,
        lightIntensity: 48000,
        ph: 6.5,
        nutrients: { nitrogen: 82, phosphorus: 45, potassium: 76 },
        location: { lat: 10.762622, lng: 106.660172, fieldName: 'Ruộng A' }
    }
];

// Mock Alerts
export const mockAlerts: AlertData[] = [
    {
        id: '1',
        type: 'warning',
        title: 'Độ ẩm đất thấp',
        message: 'Độ ẩm đất ở ruộng A đang ở mức 45%, cần tưới nước',
        timestamp: new Date().toISOString(),
        isRead: false,
        suggestions: ['Bật hệ thống tưới nước trong 30 phút', 'Kiểm tra đường ống dẫn nước']
    },
    {
        id: '2',
        type: 'danger',
        title: 'Phát hiện sâu bệnh',
        message: 'AI phát hiện dấu hiệu sâu bệnh ở khu vực B',
        timestamp: new Date(Date.now() - 1800000).toISOString(),
        isRead: false,
        suggestions: ['Kiểm tra trực tiếp khu vực B', 'Chuẩn bị thuốc trừ sâu sinh học']
    },
    {
        id: '3',
        type: 'info',
        title: 'Thời tiết thuận lợi',
        message: 'Dự báo 3 ngày tới có mưa nhẹ, tốt cho cây trồng',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        isRead: true,
        suggestions: ['Giảm lượng tưới nước', 'Chuẩn bị thu hoạch rau cải']
    }
];

// Mock Device Controls
export const mockDevices: DeviceControl[] = [
    {
        id: '1',
        name: 'Hệ thống tưới ruộng A',
        type: 'irrigation',
        status: 'off',
        lastUpdated: new Date().toISOString(),
        schedule: {
            time: '06:00',
            duration: 30,
            repeat: 'daily'
        }
    },
    {
        id: '2',
        name: 'Quạt thông gió nhà kính',
        type: 'fan',
        status: 'on',
        lastUpdated: new Date(Date.now() - 1800000).toISOString()
    },
    {
        id: '3',
        name: 'Hệ thống bón phân tự động',
        type: 'fertilizer',
        status: 'scheduled',
        lastUpdated: new Date(Date.now() - 3600000).toISOString(),
        schedule: {
            time: '05:30',
            duration: 15,
            repeat: 'weekly'
        }
    }
];

// Mock Activity Logs
export const mockActivityLogs: ActivityLog[] = [
    {
        id: '1',
        date: new Date().toISOString(),
        activity: 'Tưới nước',
        details: 'Tưới 500L nước cho ruộng A',
        category: 'irrigation',
        farmId: 'farm1'
    },
    {
        id: '2',
        date: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        activity: 'Bón phân hữu cơ',
        details: 'Bón 50kg phân compost cho ruộng B',
        category: 'fertilizing',
        farmId: 'farm1'
    },
    {
        id: '3',
        date: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        activity: 'Gieo hạt cà chua',
        details: 'Gieo 200 hạt cà chua cherry',
        category: 'planting',
        farmId: 'farm1'
    }
];

// Mock Farms for Enterprise
export const mockFarms: Farm[] = [
    {
        id: 'farm1',
        name: 'Nông trại Xanh',
        farmerId: 'farmer1',
        area: 5.2,
        crops: ['Lúa', 'Rau cải', 'Cà chua'],
        location: 'Đồng Tháp, Việt Nam',
        coordinates: { lat: 10.762622, lng: 106.660172 },
        qualityScore: 92,
        certifications: ['VietGAP', 'Organic'],
        lastHarvest: '2024-01-15',
        nextHarvest: '2024-04-20'
    },
    {
        id: 'farm2',
        name: 'Nông trại Hữu Cơ Miền Tây',
        farmerId: 'farmer2',
        area: 8.5,
        crops: ['Lúa hữu cơ', 'Rau muống', 'Bắp cải'],
        location: 'An Giang, Việt Nam',
        coordinates: { lat: 10.721665, lng: 105.177778 },
        qualityScore: 88,
        certifications: ['Organic', 'GlobalGAP'],
        lastHarvest: '2024-02-10',
        nextHarvest: '2024-05-15'
    },
    {
        id: 'farm3',
        name: 'Nông trại Công Nghệ Cao',
        farmerId: 'farmer3',
        area: 12.0,
        crops: ['Dưa leo', 'Cà chua', 'Ớt chuông'],
        location: 'Lâm Đồng, Việt Nam',
        coordinates: { lat: 11.946802, lng: 108.448120 },
        qualityScore: 95,
        certifications: ['VietGAP', 'HACCP', 'ISO 22000'],
        lastHarvest: '2024-01-20',
        nextHarvest: '2024-04-25'
    }
];

// Mock Supplier Ratings
export const mockSupplierRatings: SupplierRating[] = [
    {
        farmId: 'farm1',
        farmerName: 'Nguyễn Văn A',
        farmName: 'Nông trại Xanh',
        qualityScore: 92,
        reliabilityScore: 88,
        overallRating: 90,
        totalOrders: 25,
        lastDelivery: '2024-02-15',
        certifications: ['VietGAP', 'Organic']
    },
    {
        farmId: 'farm2',
        farmerName: 'Trần Thị B',
        farmName: 'Nông trại Hữu Cơ Miền Tây',
        qualityScore: 88,
        reliabilityScore: 92,
        overallRating: 90,
        totalOrders: 18,
        lastDelivery: '2024-02-20',
        certifications: ['Organic', 'GlobalGAP']
    },
    {
        farmId: 'farm3',
        farmerName: 'Lê Văn C',
        farmName: 'Nông trại Công Nghệ Cao',
        qualityScore: 95,
        reliabilityScore: 94,
        overallRating: 94,
        totalOrders: 32,
        lastDelivery: '2024-02-25',
        certifications: ['VietGAP', 'HACCP', 'ISO 22000']
    }
];

// Chart data for reports
export const mockChartData = {
    soilMoisture: [
        { time: '00:00', value: 65 },
        { time: '04:00', value: 62 },
        { time: '08:00', value: 58 },
        { time: '12:00', value: 55 },
        { time: '16:00', value: 52 },
        { time: '20:00', value: 59 },
        { time: '24:00', value: 63 }
    ],
    temperature: [
        { time: '00:00', value: 24 },
        { time: '04:00', value: 22 },
        { time: '08:00', value: 26 },
        { time: '12:00', value: 32 },
        { time: '16:00', value: 35 },
        { time: '20:00', value: 28 },
        { time: '24:00', value: 25 }
    ],
    yield: [
        { month: 'Jan', value: 2400 },
        { month: 'Feb', value: 1398 },
        { month: 'Mar', value: 9800 },
        { month: 'Apr', value: 3908 },
        { month: 'May', value: 4800 },
        { month: 'Jun', value: 3800 }
    ]
};
