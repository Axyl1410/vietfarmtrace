import {
    LayoutDashboard,
    Thermometer,
    Bell,
    Power,
    BookOpen,
    BarChart3,
    Users,
    Building,
    Shield,
    TrendingUp,
    Settings as SettingsIcon,
} from 'lucide-react'

export type AllowedRole = 'farmer' | 'enterprise'

export interface NavItem {
    title: string
    href: string
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
    roles: AllowedRole[]
}

export const navigationItems: NavItem[] = [
    {
        title: 'Tổng quan',
        href: '/dashboard',
        icon: LayoutDashboard,
        roles: ['farmer', 'enterprise'],
    },
    // Farmer specific
    {
        title: 'Giám sát IoT',
        href: '/dashboard/monitoring',
        icon: Thermometer,
        roles: ['farmer'],
    },
    {
        title: 'Cảnh báo',
        href: '/dashboard/alerts',
        icon: Bell,
        roles: ['farmer'],
    },
    {
        title: 'Điều khiển thiết bị',
        href: '/dashboard/devices',
        icon: Power,
        roles: ['farmer'],
    },
    {
        title: 'Nhật ký canh tác',
        href: '/dashboard/activity-log',
        icon: BookOpen,
        roles: ['farmer'],
    },
    {
        title: 'Báo cáo',
        href: '/dashboard/reports',
        icon: BarChart3,
        roles: ['farmer'],
    },
    // Enterprise specific
    {
        title: 'Quản lý nhà cung cấp',
        href: '/dashboard/suppliers',
        icon: Users,
        roles: ['enterprise'],
    },
    {
        title: 'Kiểm tra chất lượng',
        href: '/dashboard/quality-check',
        icon: Shield,
        roles: ['enterprise'],
    },
    {
        title: 'Đánh giá & So sánh',
        href: '/dashboard/evaluation',
        icon: TrendingUp,
        roles: ['enterprise'],
    },
    {
        title: 'Truy xuất nguồn gốc',
        href: '/dashboard/traceability',
        icon: Building,
        roles: ['enterprise'],
    },
    // Common
    {
        title: 'Cài đặt',
        href: '/dashboard/settings',
        icon: SettingsIcon,
        roles: ['farmer', 'enterprise'],
    },
]


