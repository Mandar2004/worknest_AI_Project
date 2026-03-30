import React, { useState } from 'react';
import {
    Settings,
    Bell,
    Moon,
    Sun,
    Globe,
    Lock,
    Trash2,
    Download,
    ChevronRight,
    Shield,
    Mail,
    Smartphone
} from 'lucide-react';

const SettingsPage = () => {
    const [settings, setSettings] = useState({
        darkMode: false,
        emailNotifications: true,
        pushNotifications: true,
        smsNotifications: false,
        marketingEmails: false,
        language: 'en',
        twoFactorEnabled: false
    });

    const toggleSetting = (key) => {
        setSettings({ ...settings, [key]: !settings[key] });
    };

    const Toggle = ({ enabled, onChange }) => (
        <button
            onClick={onChange}
            className={`relative w-12 h-6 rounded-full transition-colors ${enabled ? 'bg-primary-600' : 'bg-slate-300'}`}
        >
            <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${enabled ? 'left-7' : 'left-1'}`} />
        </button>
    );

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-heading">Settings</h1>
                <p className="text-muted mt-1">Manage your preferences and account settings</p>
            </div>

            {/* Appearance */}
            <div className="card p-6">
                <h2 className="text-lg font-bold text-heading mb-6 flex items-center gap-2">
                    <Sun size={20} />
                    Appearance
                </h2>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-4">
                            {settings.darkMode ? <Moon className="w-5 h-5 text-primary-600" /> : <Sun className="w-5 h-5 text-secondary-600" />}
                            <div>
                                <p className="font-medium text-heading">Dark Mode</p>
                                <p className="text-sm text-muted">Switch between light and dark theme</p>
                            </div>
                        </div>
                        <Toggle enabled={settings.darkMode} onChange={() => toggleSetting('darkMode')} />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-4">
                            <Globe className="w-5 h-5 text-primary-600" />
                            <div>
                                <p className="font-medium text-heading">Language</p>
                                <p className="text-sm text-muted">Select your preferred language</p>
                            </div>
                        </div>
                        <select
                            className="input w-auto py-2"
                            value={settings.language}
                            onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                        >
                            <option value="en">English</option>
                            <option value="es">Español</option>
                            <option value="fr">Français</option>
                            <option value="de">Deutsch</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Notifications */}
            <div className="card p-6">
                <h2 className="text-lg font-bold text-heading mb-6 flex items-center gap-2">
                    <Bell size={20} />
                    Notifications
                </h2>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-4">
                            <Mail className="w-5 h-5 text-primary-600" />
                            <div>
                                <p className="font-medium text-heading">Email Notifications</p>
                                <p className="text-sm text-muted">Receive updates via email</p>
                            </div>
                        </div>
                        <Toggle enabled={settings.emailNotifications} onChange={() => toggleSetting('emailNotifications')} />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-4">
                            <Bell className="w-5 h-5 text-primary-600" />
                            <div>
                                <p className="font-medium text-heading">Push Notifications</p>
                                <p className="text-sm text-muted">Receive browser push notifications</p>
                            </div>
                        </div>
                        <Toggle enabled={settings.pushNotifications} onChange={() => toggleSetting('pushNotifications')} />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-4">
                            <Smartphone className="w-5 h-5 text-primary-600" />
                            <div>
                                <p className="font-medium text-heading">SMS Notifications</p>
                                <p className="text-sm text-muted">Receive SMS for important updates</p>
                            </div>
                        </div>
                        <Toggle enabled={settings.smsNotifications} onChange={() => toggleSetting('smsNotifications')} />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-4">
                            <Mail className="w-5 h-5 text-muted" />
                            <div>
                                <p className="font-medium text-heading">Marketing Emails</p>
                                <p className="text-sm text-muted">Receive promotional content and offers</p>
                            </div>
                        </div>
                        <Toggle enabled={settings.marketingEmails} onChange={() => toggleSetting('marketingEmails')} />
                    </div>
                </div>
            </div>

            {/* Security */}
            <div className="card p-6">
                <h2 className="text-lg font-bold text-heading mb-6 flex items-center gap-2">
                    <Shield size={20} />
                    Security
                </h2>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-4">
                            <Lock className="w-5 h-5 text-primary-600" />
                            <div>
                                <p className="font-medium text-heading">Change Password</p>
                                <p className="text-sm text-muted">Update your account password</p>
                            </div>
                        </div>
                        <button className="btn-outline py-2">
                            Change
                            <ChevronRight size={16} className="ml-1" />
                        </button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-4">
                            <Smartphone className="w-5 h-5 text-success-600" />
                            <div>
                                <p className="font-medium text-heading">Two-Factor Authentication</p>
                                <p className="text-sm text-muted">Add an extra layer of security</p>
                            </div>
                        </div>
                        <Toggle enabled={settings.twoFactorEnabled} onChange={() => toggleSetting('twoFactorEnabled')} />
                    </div>
                </div>
            </div>

            {/* Data & Privacy */}
            <div className="card p-6">
                <h2 className="text-lg font-bold text-heading mb-6 flex items-center gap-2">
                    <Settings size={20} />
                    Data & Privacy
                </h2>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-4">
                            <Download className="w-5 h-5 text-primary-600" />
                            <div>
                                <p className="font-medium text-heading">Download My Data</p>
                                <p className="text-sm text-muted">Get a copy of all your data</p>
                            </div>
                        </div>
                        <button className="btn-outline py-2">
                            Request
                        </button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-100">
                        <div className="flex items-center gap-4">
                            <Trash2 className="w-5 h-5 text-red-500" />
                            <div>
                                <p className="font-medium text-red-700">Delete Account</p>
                                <p className="text-sm text-red-500">Permanently delete your account and data</p>
                            </div>
                        </div>
                        <button className="py-2 px-4 rounded-lg border-2 border-red-300 text-red-600 font-semibold hover:bg-red-100 transition-colors">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
