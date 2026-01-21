'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { apiClient, RequirementGenerationRequest } from '@/lib/api';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const DEVICE_CATEGORIES = ['Ventilator', 'CGM', 'ECG', 'Dialysis', 'MRI'];
const DEVICE_CLASSES = ['II', 'III'];
const USAGE_ENVIRONMENTS = ['ICU', 'Home', 'Hospital', 'Ambulatory'];

const FUNCTIONAL_OPTIONS = [
    'Real-time monitoring',
    'Data logging and storage',
    'Alarm system',
    'User interface display',
    'Wireless connectivity',
    'Battery backup',
    'Auto-calibration',
    'Remote monitoring',
    'Multi-parameter measurement',
    'Trend analysis'
];

export default function GeneratePage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    // Form state
    const [deviceName, setDeviceName] = useState('');
    const [deviceClass, setDeviceClass] = useState('II');
    const [deviceCategory, setDeviceCategory] = useState('Ventilator');
    const [targetRegion, setTargetRegion] = useState('');

    const [clinicalDescription, setClinicalDescription] = useState('');
    const [patientType, setPatientType] = useState('');
    const [usageEnvironment, setUsageEnvironment] = useState('ICU');

    const [selectedFunctions, setSelectedFunctions] = useState<string[]>([]);
    const [customFunctions, setCustomFunctions] = useState('');

    const [powerLimit, setPowerLimit] = useState('');
    const [sizeLimit, setSizeLimit] = useState('');
    const [reliabilityTarget, setReliabilityTarget] = useState('');
    const [costRange, setCostRange] = useState('');
    const [environmentalConstraints, setEnvironmentalConstraints] = useState('');

    const [iso60601, setIso60601] = useState(true);
    const [iso14971, setIso14971] = useState(true);
    const [iso62366, setIso62366] = useState(false);

    const toggleFunction = (func: string) => {
        setSelectedFunctions(prev =>
            prev.includes(func) ? prev.filter(f => f !== func) : [...prev, func]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess(false);
        setLoading(true);

        try {
            const customFuncs = customFunctions
                .split('\n')
                .map(f => f.trim())
                .filter(f => f.length > 0);

            const request: RequirementGenerationRequest = {
                device_info: {
                    device_name: deviceName,
                    device_class: deviceClass,
                    device_category: deviceCategory,
                    target_region: targetRegion,
                },
                clinical_purpose: {
                    description: clinicalDescription,
                    patient_type: patientType,
                    usage_environment: usageEnvironment,
                },
                functional_requirements: {
                    selected_functions: selectedFunctions,
                    custom_functions: customFuncs,
                },
                non_functional_constraints: {
                    power_limit: powerLimit || undefined,
                    size_limit: sizeLimit || undefined,
                    reliability_target: reliabilityTarget || undefined,
                    cost_range: costRange || undefined,
                    environmental_constraints: environmentalConstraints || undefined,
                },
                regulatory_standards: {
                    iso_60601: iso60601,
                    iso_14971: iso14971,
                    iso_62366: iso62366,
                },
            };

            const result = await apiClient.generateRequirements(request);
            setSuccess(true);

            // Redirect to requirements page after a short delay
            setTimeout(() => {
                router.push(`/requirements/${result.project_id}`);
            }, 1500);
        } catch (err: any) {
            setError(err.message || 'Failed to generate requirements');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
            <Sidebar />

            <div className="flex-1 ml-64">
                <Header />

                <main className="pt-16 p-8">
                    {/* Page Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            Generate Requirements
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            AI-powered requirement generation from medical device intent
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-3">
                            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                            <span className="text-red-700 dark:text-red-400">{error}</span>
                        </div>
                    )}

                    {success && (
                        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                            <span className="text-green-700 dark:text-green-400">
                                Requirements generated successfully! Redirecting...
                            </span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Device Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle>1. Device Information</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Device Name *
                                        </label>
                                        <input
                                            type="text"
                                            value={deviceName}
                                            onChange={(e) => setDeviceName(e.target.value)}
                                            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                            placeholder="e.g., Advanced ICU Ventilator"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Device Class *
                                        </label>
                                        <select
                                            value={deviceClass}
                                            onChange={(e) => setDeviceClass(e.target.value)}
                                            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                            required
                                        >
                                            {DEVICE_CLASSES.map(cls => (
                                                <option key={cls} value={cls}>Class {cls}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Device Category *
                                        </label>
                                        <select
                                            value={deviceCategory}
                                            onChange={(e) => setDeviceCategory(e.target.value)}
                                            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                            required
                                        >
                                            {DEVICE_CATEGORIES.map(cat => (
                                                <option key={cat} value={cat}>{cat}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Target Region *
                                        </label>
                                        <input
                                            type="text"
                                            value={targetRegion}
                                            onChange={(e) => setTargetRegion(e.target.value)}
                                            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                            placeholder="e.g., EU, US, Global"
                                            required
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Clinical Purpose */}
                        <Card>
                            <CardHeader>
                                <CardTitle>2. Clinical Purpose</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Clinical Description *
                                        </label>
                                        <textarea
                                            value={clinicalDescription}
                                            onChange={(e) => setClinicalDescription(e.target.value)}
                                            rows={4}
                                            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                            placeholder="Describe the clinical purpose and intended use of the device..."
                                            required
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Patient Type *
                                            </label>
                                            <input
                                                type="text"
                                                value={patientType}
                                                onChange={(e) => setPatientType(e.target.value)}
                                                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                                placeholder="e.g., Adult, Pediatric, Neonatal"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Usage Environment *
                                            </label>
                                            <select
                                                value={usageEnvironment}
                                                onChange={(e) => setUsageEnvironment(e.target.value)}
                                                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                                required
                                            >
                                                {USAGE_ENVIRONMENTS.map(env => (
                                                    <option key={env} value={env}>{env}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Functional Requirements */}
                        <Card>
                            <CardHeader>
                                <CardTitle>3. Functional Requirements</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                                            Select Functions
                                        </label>
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                            {FUNCTIONAL_OPTIONS.map(func => (
                                                <label
                                                    key={func}
                                                    className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedFunctions.includes(func)}
                                                        onChange={() => toggleFunction(func)}
                                                        className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                                    />
                                                    <span className="text-sm text-gray-700 dark:text-gray-300">{func}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Custom Functions (one per line)
                                        </label>
                                        <textarea
                                            value={customFunctions}
                                            onChange={(e) => setCustomFunctions(e.target.value)}
                                            rows={3}
                                            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                            placeholder="Enter additional custom functions..."
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Non-Functional Constraints */}
                        <Card>
                            <CardHeader>
                                <CardTitle>4. Non-Functional Constraints</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Power Limit
                                        </label>
                                        <input
                                            type="text"
                                            value={powerLimit}
                                            onChange={(e) => setPowerLimit(e.target.value)}
                                            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                            placeholder="e.g., 100W max"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Size Limit
                                        </label>
                                        <input
                                            type="text"
                                            value={sizeLimit}
                                            onChange={(e) => setSizeLimit(e.target.value)}
                                            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                            placeholder="e.g., 30x40x50 cm"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Reliability Target
                                        </label>
                                        <input
                                            type="text"
                                            value={reliabilityTarget}
                                            onChange={(e) => setReliabilityTarget(e.target.value)}
                                            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                            placeholder="e.g., 99.9% uptime"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Cost Range
                                        </label>
                                        <input
                                            type="text"
                                            value={costRange}
                                            onChange={(e) => setCostRange(e.target.value)}
                                            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                            placeholder="e.g., $5000-$10000"
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Environmental Constraints
                                        </label>
                                        <input
                                            type="text"
                                            value={environmentalConstraints}
                                            onChange={(e) => setEnvironmentalConstraints(e.target.value)}
                                            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                            placeholder="e.g., Operating temp: 10-40°C, Humidity: 15-95%"
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Regulatory Standards */}
                        <Card>
                            <CardHeader>
                                <CardTitle>5. Regulatory Standards</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    <label className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={iso60601}
                                            onChange={(e) => setIso60601(e.target.checked)}
                                            className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                        />
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">ISO 60601-1</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Medical electrical equipment safety</p>
                                        </div>
                                    </label>

                                    <label className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={iso14971}
                                            onChange={(e) => setIso14971(e.target.checked)}
                                            className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                        />
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">ISO 14971</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Risk management for medical devices</p>
                                        </div>
                                    </label>

                                    <label className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={iso62366}
                                            onChange={(e) => setIso62366(e.target.checked)}
                                            className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                        />
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">ISO 62366-2</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">Usability engineering for medical devices</p>
                                        </div>
                                    </label>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Submit Button */}
                        <div className="flex justify-end gap-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => router.push('/dashboard')}
                                disabled={loading}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                disabled={loading}
                                className="min-w-[200px]"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                        AI analyzing medical design intent...
                                    </>
                                ) : (
                                    'Generate Requirements'
                                )}
                            </Button>
                        </div>
                    </form>

                    <Footer />
                </main>
            </div>
        </div>
    );
}
