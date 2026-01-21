'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    FileText,
    FolderKanban,
    Settings,
    LogOut
} from 'lucide-react';
import Image from 'next/image';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'New Requirement', href: '/generate', icon: FileText },
    { name: 'Projects', href: '/projects', icon: FolderKanban },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    const handleLogout = () => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        window.location.href = '/';
    };

    return (
        <div className="flex flex-col w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-screen fixed left-0 top-0">
            {/* Logo */}
            <div className="flex items-center gap-3 px-6 py-6 border-b border-gray-200 dark:border-gray-800">
                <Image
                    src="/images/anukriti_req_logo.png"
                    alt="Logo"
                    width={40}
                    height={40}
                    className="rounded-lg shadow-sm"
                />
                <div>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">AnukritiREQ</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Medical Requirement Intelligence</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-1">
                {navigation.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                                }`}
                        >
                            <Icon className="w-5 h-5" />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* User Section */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                </button>
                <div className="mt-4 px-4">
                    <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest text-center">
                        Anukriti AI v1.0
                    </p>
                </div>
            </div>
        </div>
    );
}
