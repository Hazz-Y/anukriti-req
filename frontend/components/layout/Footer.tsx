'use client';

import React from 'react';
import Image from 'next/image';

export function Footer() {
    return (
        <footer className="mt-auto py-8 border-t border-gray-200 dark:border-gray-800">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <Image
                        src="/images/anukriti_req_logo.png"
                        alt="Anukriti Logo"
                        width={48}
                        height={48}
                        className="opacity-80 grayscale hover:grayscale-0 transition-all duration-300"
                    />
                    <div>
                        <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                            Anukriti AI Ecosystem
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            Requirement Management • Global Compliance • Digital Twins
                        </p>
                    </div>
                </div>

                <div className="flex flex-col items-center md:items-end gap-2">
                    <div className="flex items-center gap-4 text-xs font-medium text-gray-500 dark:text-gray-400">
                        <span>ISO 60601-1</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></span>
                        <span>ISO 14971</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></span>
                        <span>ISO 62366-2</span>
                    </div>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                        © 2026 Anukriti AI. All Rights Reserved. Enterprise Edition.
                    </p>
                </div>
            </div>
        </footer>
    );
}
