import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Save, Bell, Shield, Palette, Trash2, User, CreditCard, 
  Globe, Moon, Sun, Eye, EyeOff, Key, Download, CheckCircle 
} from 'lucide-react';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    theme: 'dark',
    notifications: {
      push: true,
      email: false,
      sms: false,
      newsletter: true
    },
    privacy: {
      profileVisibility: 'public',
      dataSharing: false,
      personalizedAds: true
    },
    language: 'en',
    currency: 'USD'
  });

  const [user, setUser] = useState({
    firstName: 'Alex',
    lastName: 'Johnson',
    email: 'alex.johnson@example.com',
    phone: '+1 (555) 123-4567',
    avatar: null
  });

  const [security, setSecurity] = useState({
    twoFactorEnabled: false,
    loginAlerts: true,
    sessionTimeout: 30
  });

  const [subscription] = useState({
    plan: 'Premium',
    status: 'active',
    nextBilling: '2024-03-15',
    price: '$14.99/month'
  });

  const [saving, setSaving] = useState(false);
  const [activeSection, setActiveSection] = useState('profile');
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedSettings = localStorage.getItem('movieflix-settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // 🌓 Add/remove Tailwind's dark class when theme changes
  useEffect(() => {
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      localStorage.setItem('movieflix-settings', JSON.stringify(settings));
      const saveBtn = document.getElementById('save-btn');
      if (saveBtn) {
        saveBtn.innerHTML = '<CheckCircle className="w-5 h-5" /> Saved!';
        setTimeout(() => setSaving(false), 1500);
      }
    } catch (error) {
      console.error('Failed to save settings:', error);
      setSaving(false);
    }
  };

  // 🔧 Separate function for theme toggle
  const updateTheme = (value) => {
    setSettings((prev) => ({ ...prev, theme: value }));
  };

  const updateSetting = (category, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const updateUserInfo = (field, value) => {
    setUser((prev) => ({ ...prev, [field]: value }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
  };

  const changePassword = () => {
    if (passwordForm.new !== passwordForm.confirm) {
      alert('New passwords do not match!');
      return;
    }
    alert('Password changed successfully!');
    setShowPasswordForm(false);
    setPasswordForm({ current: '', new: '', confirm: '' });
  };

  const SidebarItem = ({ icon: Icon, label, section }) => (
    <button
      onClick={() => setActiveSection(section)}
      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
        activeSection === section
          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
          : 'text-gray-400 hover:bg-gray-800 hover:text-white'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  const ToggleSwitch = ({ enabled, onChange, color = 'blue' }) => (
    <button
      onClick={onChange}
      className={`w-14 h-7 rounded-full relative transition-all duration-300 ${
        enabled 
          ? color === 'blue' ? 'bg-blue-500' : color === 'green' ? 'bg-green-500' : 'bg-purple-500'
          : 'bg-gray-600'
      }`}
    >
      <div className={`w-5 h-5 rounded-full bg-white absolute top-1 transition-all duration-300 ${
        enabled ? 'left-8' : 'left-1'
      }`}></div>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-3 rounded-2xl bg-gray-800 hover:bg-gray-700 transition-all duration-200 hover:scale-105"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Account Settings
              </h1>
              <p className="text-gray-400">Manage your MovieFlix experience</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 rounded-full">
              <span className="font-semibold">{subscription.plan} Member</span>
            </div>
            <button
              id="save-btn"
              onClick={handleSaveSettings}
              disabled={saving}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 transition-all duration-200 flex items-center gap-2 font-semibold hover:scale-105"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-2">
            <SidebarItem icon={User} label="Profile" section="profile" />
            <SidebarItem icon={Palette} label="Appearance" section="appearance" />
            <SidebarItem icon={Bell} label="Notifications" section="notifications" />
            <SidebarItem icon={Shield} label="Security" section="security" />
            <SidebarItem icon={Globe} label="Language & Region" section="language" />
            <SidebarItem icon={CreditCard} label="Subscription" section="subscription" />
            <SidebarItem icon={Download} label="Data Management" section="data" />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-gray-800/50 backdrop-blur-lg rounded-3xl p-8 border border-gray-700/50">
              {activeSection === 'appearance' && (
                <div className="space-y-8">
                  <div className="flex items-center gap-4 mb-6">
                    <Palette className="w-8 h-8 text-purple-400" />
                    <h2 className="text-2xl font-bold">Appearance Settings</h2>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-6 rounded-2xl bg-gray-700/50">
                      <div>
                        <p className="font-semibold">Theme</p>
                        <p className="text-gray-400">Choose your preferred interface theme</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateTheme('light')}
                          className={`p-3 rounded-xl border-2 transition-all ${
                            settings.theme === 'light'
                              ? 'border-blue-500 bg-blue-500/20'
                              : 'border-gray-600'
                          }`}
                        >
                          <Sun className="w-6 h-6" />
                        </button>
                        <button
                          onClick={() => updateTheme('dark')}
                          className={`p-3 rounded-xl border-2 transition-all ${
                            settings.theme === 'dark'
                              ? 'border-blue-500 bg-blue-500/20'
                              : 'border-gray-600'
                          }`}
                        >
                          <Moon className="w-6 h-6" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'profile' && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input
                      type="text"
                      value={user.firstName}
                      onChange={(e) => updateUserInfo('firstName', e.target.value)}
                      className="bg-gray-700 rounded-xl px-4 py-3"
                      placeholder="First Name"
                    />
                    <input
                      type="text"
                      value={user.lastName}
                      onChange={(e) => updateUserInfo('lastName', e.target.value)}
                      className="bg-gray-700 rounded-xl px-4 py-3"
                      placeholder="Last Name"
                    />
                    <input
                      type="email"
                      value={user.email}
                      onChange={(e) => updateUserInfo('email', e.target.value)}
                      className="bg-gray-700 rounded-xl px-4 py-3"
                      placeholder="Email"
                    />
                    <input
                      type="tel"
                      value={user.phone}
                      onChange={(e) => updateUserInfo('phone', e.target.value)}
                      className="bg-gray-700 rounded-xl px-4 py-3"
                      placeholder="Phone"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
