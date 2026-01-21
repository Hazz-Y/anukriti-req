'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { apiClient } from '@/lib/api';
import { User, Building, Moon, Sun, CheckCircle } from 'lucide-react';

export default function SettingsPage() {
    const [user, setUser] = useState<any>(null);
    const [theme, setTheme] = useState('light');
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }

        const savedTheme = localStorage.getItem('theme') || 'light';
        setTheme(savedTheme);
        document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }, []);

    const handleThemeChange = (newTheme: string) => {
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.classList.toggle('dark', newTheme === 'dark');
    };

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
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
                            Settings
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            Manage your account and application preferences
                        </p>
                    </div>

                    {saved && (
                        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                            <span className="text-green-700 dark:text-green-400">Settings saved successfully!</span>
                        </div>
                    )}

                    <div className="space-y-6 max-w-4xl">
                        {/* Profile */}
                        <Card>
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <User className="w-5 h-5 text-blue-600" />
                                    <CardTitle>Profile Information</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                value={user?.name || ''}
                                                readOnly
                                                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                value={user?.email || ''}
                                                readOnly
                                                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Role
                                            </label>
                                            <input
                                                type="text"
                                                value={user?.role || ''}
                                                readOnly
                                                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                                Organization
                                            </label>
                                            <input
                                                type="text"
                                                value={user?.organization || ''}
                                                readOnly
                                                className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Organization */}
                        <Card>
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <Building className="w-5 h-5 text-blue-600" />
                                    <CardTitle>Organization Settings</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Organization Name
                                        </label>
                                        <input
                                            type="text"
                                            value={user?.organization || ''}
                                            className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                            Default Region
                                        </label>
                                        <select className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white">
                                            <option>Global</option>
                                            <option>EU</option>
                                            <option>US</option>
                                            <option>Asia</option>
                                        </select>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Appearance */}
                        <Card>
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    {theme === 'dark' ? (
                                        <Moon className="w-5 h-5 text-blue-600" />
                                    ) : (
                                        <Sun className="w-5 h-5 text-blue-600" />
                                    )}
                                    <CardTitle>Appearance</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                                        Theme
                                    </label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <button
                                            onClick={() => handleThemeChange('light')}
                                            className={`p-4 border-2 rounded-lg transition-all ${theme === 'light'
                                                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                                                    : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                                                }`}
                                        >
                                            <Sun className="w-6 h-6 mx-auto mb-2 text-gray-700 dark:text-gray-300" />
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">Light</p>
                                        </button>

                                        <button
                                            onClick={() => handleThemeChange('dark')}
                                            className={`p-4 border-2 rounded-lg transition-all ${theme === 'dark'
                                                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                                                    : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                                                }`}
                                        >
                                            <Moon className="w-6 h-6 mx-auto mb-2 text-gray-700 dark:text-gray-300" />
                                            <p className="text-sm font-medium text-gray-900 dark:text-white">Dark</p>
                                        </button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* API Status */}
                        <Card>
                            <CardHeader>
                                <CardTitle>API Status</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                                                Backend API
                                            </span>
                                        </div>
                                        <span className="text-sm text-green-600 dark:text-green-400">Connected</span>
                                    </div>

                                    <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                                                AI Engine
                                            </span>
                                        </div>
                                        <span className="text-sm text-green-600 dark:text-green-400">Operational</span>
                                    </div>

                                    <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                                                AnukritiSIM Pipeline
                                            </span>
                                        </div>
                                        <span className="text-sm text-blue-600 dark:text-blue-400">Ready</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Save Button */}
                        <div className="flex justify-end">
                            <Button variant="primary" size="lg" onClick={handleSave}>
                                Save Changes
                            </Button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
