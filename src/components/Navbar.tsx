import { useState, useRef, useEffect } from 'react';

type NavItem = 'Home' | 'Business' | 'Accounting' | 'Payroll' | 'Projects' | 'Contacts';

interface NavbarProps {
    currentView: string;
    onNavigate: (view: string) => void;
}

export const Navbar = ({ currentView, onNavigate }: NavbarProps) => {
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const navItems: NavItem[] = [
        'Home', 'Business', 'Accounting', 'Payroll', 'Projects', 'Contacts'
    ];

    const handleNavClick = (item: NavItem) => {
        if (item === 'Accounting') {
            setActiveDropdown(activeDropdown === 'Accounting' ? null : 'Accounting');
        } else {
            setActiveDropdown(null);
            // Map other items to views or placeholders
            const viewMap: Record<string, string> = {
                'Home': 'dashboard',
                'Contacts': 'contacts',
                'Payroll': 'payroll',
                'Business': 'sales', // simplified
                'Projects': 'projects'
            };
            onNavigate(viewMap[item] || 'dashboard');
        }
    };

    const handleDropdownItemClick = (view: string) => {
        onNavigate(view);
        setActiveDropdown(null);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setActiveDropdown(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <nav className="bg-[#0b2440] text-white shadow-md relative z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-14">

                    {/* Left Side: Logo & Main Menu */}
                    <div className="flex items-center space-x-4">
                        {/* Logo / Company Selector */}
                        <div className="flex items-center cursor-pointer">
                            <span className="text-xl font-bold mr-2">SpecCon Holdings</span>
                            <div className="bg-[#183957] px-2 py-1 rounded text-sm flex items-center">
                                <span>My Business</span>
                                <svg className="w-3 h-3 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex space-x-1" ref={dropdownRef}>
                            {navItems.map((item) => (
                                <div key={item} className="relative">
                                    <button
                                        onClick={() => handleNavClick(item)}
                                        className={`px-3 py-4 text-sm font-medium hover:bg-[#183957] border-b-4 border-transparent hover:border-blue-400 transition-colors flex items-center ${((currentView === 'bank-accounts' || currentView === 'reconciliation' || currentView === 'reports' || currentView === 'chart-of-accounts' || currentView === 'manual-journals') && item === 'Accounting') || currentView === item.toLowerCase() ? 'border-blue-400 bg-[#183957]' : ''
                                            }`}
                                    >
                                        {item}
                                        {item === 'Accounting' && <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>}
                                    </button>

                                    {/* Accounting Dropdown */}
                                    {item === 'Accounting' && activeDropdown === 'Accounting' && (
                                        <div className="absolute left-0 mt-0 w-48 bg-white rounded-b shadow-lg py-2 text-gray-800 border-t-2 border-blue-500 z-50">
                                            <button onClick={() => handleDropdownItemClick('bank-accounts')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">Bank accounts</button>
                                            <button onClick={() => handleDropdownItemClick('reports')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">Reports</button>
                                            <button onClick={() => handleDropdownItemClick('chart-of-accounts')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">Chart of accounts</button>
                                            <button onClick={() => handleDropdownItemClick('manual-journals')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm">Manual journals</button>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Actions & Profile */}
                    <div className="flex items-center space-x-4 text-gray-300">
                        <button className="hover:text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg></button>
                        <button className="hover:text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg></button>
                        <button className="hover:text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></button>
                        <button className="hover:text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg></button>
                        <button className="hover:text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg></button>
                        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold cursor-pointer border border-[#183957]">JP</div>
                    </div>
                </div>
            </div>
        </nav>
    );
};
