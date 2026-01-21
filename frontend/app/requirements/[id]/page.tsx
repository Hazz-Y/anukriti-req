'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { apiClient, RequirementGenerationResponse, Requirement } from '@/lib/api';
import {
    Loader2,
    Download,
    Send,
    Search,
    Filter,
    CheckCircle,
    AlertCircle
} from 'lucide-react';

type TabType = 'system' | 'hardware' | 'electrical' | 'software' | 'safety' | 'compliance';

export default function RequirementsPage() {
    const router = useRouter();
    const params = useParams();
    const projectId = params.id as string;

    const [requirements, setRequirements] = useState<RequirementGenerationResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<TabType>('system');
    const [searchQuery, setSearchQuery] = useState('');
    const [filterPriority, setFilterPriority] = useState('all');
    const [sending, setSending] = useState(false);
    const [sendSuccess, setSendSuccess] = useState(false);

    useEffect(() => {
        if (projectId) {
            loadRequirements();
        }
    }, [projectId]);

    const loadRequirements = async () => {
        try {
            const data = await apiClient.getRequirements(projectId);
            setRequirements(data);
        } catch (error) {
            console.error('Failed to load requirements:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async (format: 'json' | 'pdf') => {
        try {
            const data = await apiClient.exportRequirements(projectId, format);

            if (format === 'json') {
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `requirements-${projectId}.json`;
                a.click();
            }
        } catch (error) {
            console.error('Export failed:', error);
        }
    };

    const handleSendToSimulation = async () => {
        setSending(true);
        try {
            await apiClient.sendToSimulation(projectId);
            setSendSuccess(true);
            setTimeout(() => setSendSuccess(false), 3000);
        } catch (error) {
            console.error('Failed to send to simulation:', error);
        } finally {
            setSending(false);
        }
    };

    const filterRequirements = (reqs: Requirement[]) => {
        return reqs.filter(req => {
            const matchesSearch = req.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                req.id.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesPriority = filterPriority === 'all' || req.priority === filterPriority;
            return matchesSearch && matchesPriority;
        });
    };

    const renderRequirementsTable = (reqs: Requirement[]) => {
        const filtered = filterRequirements(reqs);

        if (filtered.length === 0) {
            return (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                    No requirements found matching your filters
                </div>
            );
        }

        return (
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-200 dark:border-gray-700">
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300 w-32">
                                ID
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                                Description
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300 w-24">
                                Priority
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300 w-24">
                                Risk
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300 w-32">
                                Verification
                            </th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300 w-40">
                                Compliance
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((req) => (
                            <tr
                                key={req.id}
                                className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                            >
                                <td className="py-4 px-4">
                                    <code className="text-xs font-mono text-blue-600 dark:text-blue-400">
                                        {req.id}
                                    </code>
                                </td>
                                <td className="py-4 px-4 text-gray-700 dark:text-gray-300">
                                    {req.description}
                                </td>
                                <td className="py-4 px-4">
                                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${req.priority === 'High' || req.priority === 'CRITICAL'
                                        ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                        : req.priority === 'Medium'
                                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                                            : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                        }`}>
                                        {req.priority}
                                    </span>
                                </td>
                                <td className="py-4 px-4">
                                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${req.risk_level === 'Critical' || req.risk_level === 'High'
                                        ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                                        : req.risk_level === 'Medium'
                                            ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                                            : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                                        }`}>
                                        {req.risk_level}
                                    </span>
                                </td>
                                <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                                    {req.verification_method}
                                </td>
                                <td className="py-4 px-4">
                                    <div className="flex flex-wrap gap-1">
                                        {req.compliance_tags.map(tag => (
                                            <span
                                                key={tag}
                                                className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    };

    const renderComplianceMapping = () => {
        if (!requirements) return null;

        const { compliance_mapping } = requirements;

        return (
            <div className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>ISO 60601-1 - Medical Electrical Equipment Safety</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                            {compliance_mapping.ISO60601.length} requirements mapped
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {compliance_mapping.ISO60601.map(reqId => (
                                <code key={reqId} className="text-xs font-mono px-2 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded">
                                    {reqId}
                                </code>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>ISO 14971 - Risk Management</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                            {compliance_mapping.ISO14971.length} requirements mapped
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {compliance_mapping.ISO14971.map(reqId => (
                                <code key={reqId} className="text-xs font-mono px-2 py-1 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded">
                                    {reqId}
                                </code>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>ISO 62366-2 - Usability Engineering</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                            {compliance_mapping.ISO62366.length} requirements mapped
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {compliance_mapping.ISO62366.map(reqId => (
                                <code key={reqId} className="text-xs font-mono px-2 py-1 bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 rounded">
                                    {reqId}
                                </code>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            </div>
        );
    }

    if (!requirements) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                    <p className="text-gray-600 dark:text-gray-400">Requirements not found</p>
                </div>
            </div>
        );
    }

    const tabs = [
        { id: 'system' as TabType, label: 'System', count: requirements.system_requirements.length },
        { id: 'hardware' as TabType, label: 'Hardware', count: requirements.hardware_requirements.length },
        { id: 'electrical' as TabType, label: 'Electrical', count: requirements.electrical_requirements.length },
        { id: 'software' as TabType, label: 'Software', count: requirements.software_requirements.length },
        { id: 'safety' as TabType, label: 'Safety', count: requirements.safety_requirements.length },
        { id: 'compliance' as TabType, label: 'Compliance Mapping', count: 0 },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
            <Sidebar />

            <div className="flex-1 ml-64">
                <Header />

                <main className="pt-16 p-8">
                    {/* Page Header */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                    Requirements Output
                                </h1>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Project ID: <code className="text-sm font-mono">{projectId}</code>
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="text-right mr-4">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Simulation Readiness</p>
                                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                        {requirements.simulation_readiness_score}%
                                    </p>
                                </div>
                                <Button
                                    variant="outline"
                                    onClick={() => handleExport('json')}
                                >
                                    <Download className="w-4 h-4 mr-2" />
                                    Export JSON
                                </Button>
                                <Button
                                    variant="secondary"
                                    onClick={handleSendToSimulation}
                                    disabled={sending}
                                >
                                    {sending ? (
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    ) : (
                                        <Send className="w-4 h-4 mr-2" />
                                    )}
                                    Send to AnukritiSIM
                                </Button>
                            </div>
                        </div>

                        {sendSuccess && (
                            <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                                <span className="text-green-700 dark:text-green-400">
                                    Successfully sent to AnukritiSIM pipeline!
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Tabs */}
                    <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
                        <div className="flex gap-1">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-6 py-3 font-medium text-sm transition-colors relative ${activeTab === tab.id
                                        ? 'text-blue-600 dark:text-blue-400'
                                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                                        }`}
                                >
                                    {tab.label}
                                    {tab.count > 0 && (
                                        <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-gray-200 dark:bg-gray-700">
                                            {tab.count}
                                        </span>
                                    )}
                                    {activeTab === tab.id && (
                                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400"></div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Filters */}
                    {activeTab !== 'compliance' && (
                        <div className="flex gap-4 mb-6">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search requirements..."
                                    className="w-full pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                />
                            </div>

                            <div className="relative">
                                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <select
                                    value={filterPriority}
                                    onChange={(e) => setFilterPriority(e.target.value)}
                                    className="pl-10 pr-8 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white appearance-none"
                                >
                                    <option value="all">All Priorities</option>
                                    <option value="High">High</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Low">Low</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Content */}
                    <Card>
                        <CardContent className="p-0">
                            {activeTab === 'system' && renderRequirementsTable(requirements.system_requirements)}
                            {activeTab === 'hardware' && renderRequirementsTable(requirements.hardware_requirements)}
                            {activeTab === 'electrical' && renderRequirementsTable(requirements.electrical_requirements)}
                            {activeTab === 'software' && renderRequirementsTable(requirements.software_requirements)}
                            {activeTab === 'safety' && renderRequirementsTable(requirements.safety_requirements)}
                            {activeTab === 'compliance' && (
                                <div className="p-6">
                                    {renderComplianceMapping()}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Footer />
                </main>
            </div>
        </div>
    );
}
