'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { apiClient, DashboardStats, Project } from '@/lib/api';
import {
    Activity,
    FileText,
    CheckCircle,
    Send,
    TrendingUp,
    ArrowRight,
    Loader2
} from 'lucide-react';
import {
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';

export default function DashboardPage() {
    const router = useRouter();
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [projects, setProjects] = useState<Project[]>([]);
    const [charts, setCharts] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('auth_token');
        if (!token) {
            router.push('/');
            return;
        }

        loadDashboardData();
    }, [router]);

    const loadDashboardData = async () => {
        try {
            const [statsData, projectsData, chartsData] = await Promise.all([
                apiClient.getDashboardStats(),
                apiClient.getProjects(),
                apiClient.getDashboardCharts(),
            ]);

            setStats(statsData);
            setProjects(projectsData.slice(0, 5)); // Recent 5 projects
            setCharts(chartsData);
        } catch (error) {
            console.error('Failed to load dashboard:', error);
        } finally {
            setLoading(false);
        }
    };

    const COLORS = ['#3b82f6', '#2dd4bf', '#8b5cf6', '#f59e0b', '#ef4444'];

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
            <Sidebar />

            <div className="flex-1 ml-64">
                <Header />

                <main className="pt-16 p-8">
                    {/* Page Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            Dashboard
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Overview of your medical device requirement projects
                        </p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <Card className="gradient-card">
                            <CardContent className="pt-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                                            Active Projects
                                        </p>
                                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                                            {stats?.active_projects || 0}
                                        </p>
                                    </div>
                                    <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                        <Activity className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 mt-4 text-sm text-green-600 dark:text-green-400">
                                    <TrendingUp className="w-4 h-4" />
                                    <span>In progress</span>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="gradient-card">
                            <CardContent className="pt-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                                            Total Requirements
                                        </p>
                                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                                            {stats?.total_requirements || 0}
                                        </p>
                                    </div>
                                    <div className="w-12 h-12 rounded-lg bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center">
                                        <FileText className="w-6 h-6 text-teal-600 dark:text-teal-400" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 mt-4 text-sm text-gray-600 dark:text-gray-400">
                                    <span>Generated</span>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="gradient-card">
                            <CardContent className="pt-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                                            Compliance Coverage
                                        </p>
                                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                                            {stats?.compliance_coverage || 0}%
                                        </p>
                                    </div>
                                    <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                                        <CheckCircle className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 mt-4 text-sm text-gray-600 dark:text-gray-400">
                                    <span>ISO Standards</span>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="gradient-card">
                            <CardContent className="pt-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                                            Simulation Ready
                                        </p>
                                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                                            {stats?.simulation_ready_projects || 0}
                                        </p>
                                    </div>
                                    <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <Send className="w-6 h-6 text-green-600 dark:text-green-400" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 mt-4 text-sm text-gray-600 dark:text-gray-400">
                                    <span>Sent to AnukritiSIM</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Charts Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                        {/* Requirements by Device Type */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Requirements by Device Type</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={charts?.requirements_by_device || []}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                        <XAxis dataKey="device_type" stroke="#6b7280" />
                                        <YAxis stroke="#6b7280" />
                                        <Tooltip />
                                        <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>

                        {/* Requirements by Category */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Requirements by Category</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={300}>
                                    <PieChart>
                                        <Pie
                                            data={charts?.requirements_by_category || []}
                                            cx="50%"
                                            cy="50%"
                                            labelLine={false}
                                            label={({ payload, percent }) => `${payload.category}: ${((percent || 0) * 100).toFixed(0)}%`}
                                            outerRadius={100}
                                            fill="#8884d8"
                                            dataKey="count"
                                        >
                                            {(charts?.requirements_by_category || []).map((entry: any, index: number) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Recent Projects Table */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Recent Projects</CardTitle>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => router.push('/projects')}
                            >
                                View All
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-200 dark:border-gray-700">
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                                                Project Name
                                            </th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                                                Category
                                            </th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                                                Requirements
                                            </th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                                                Status
                                            </th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                                                Compliance
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {projects.map((project) => (
                                            <tr
                                                key={project.id}
                                                className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition-colors"
                                                onClick={() => router.push(`/projects/${project.id}`)}
                                            >
                                                <td className="py-4 px-4">
                                                    <p className="font-medium text-gray-900 dark:text-white">{project.name}</p>
                                                    <p className="text-sm text-gray-500 dark:text-gray-400">Class {project.device_class}</p>
                                                </td>
                                                <td className="py-4 px-4 text-gray-700 dark:text-gray-300">
                                                    {project.category}
                                                </td>
                                                <td className="py-4 px-4 text-gray-700 dark:text-gray-300">
                                                    {project.requirements_count}
                                                </td>
                                                <td className="py-4 px-4">
                                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${project.status === 'Draft'
                                                        ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                        : project.status === 'Validated'
                                                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                                            : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                                                        }`}>
                                                        {project.status}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-4 text-gray-700 dark:text-gray-300">
                                                    {project.compliance_coverage}%
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>

                    <Footer />
                </main>
            </div>
        </div>
    );
}
