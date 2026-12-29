import React, { useEffect, useState } from "react";
import {
  UserRound,
  Palette,
  Bell,
  ShieldCheck,
  Moon,
  Sun,
  Camera,
  Search,
  Check,
  Save,
  RotateCcw,
  Mail,
  ClipboardList,
  Users,
  LockKeyhole,
  CheckCircle2,
} from "lucide-react";

// ==========================================
// SETTINGS NAVIGATION
// ==========================================

const settingsTabs = [
  { id: "profile", label: "Profile Settings", icon: UserRound },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
];

const defaultSettings = {
  name: "",
  email: "",
  bio: "",
  avatar: "",
  theme: "dark",
  notifications: {
    email: true,
    tasks: true,
    employees: true,
    desktop: false,
  },
};

const getSavedSettings = () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem("teamSyncSettings") || "{}"
    );

    return {
      ...defaultSettings,
      ...saved,
      theme: localStorage.getItem("theme") || saved.theme || "dark",
      notifications: {
        ...defaultSettings.notifications,
        ...saved.notifications,
      },
    };
  } catch {
    return defaultSettings;
  }
};

// ==========================================
// REUSABLE TOGGLE SWITCH
// ==========================================

const ToggleSwitch = ({ checked, onChange, label }) => {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`
        relative h-6 w-11 shrink-0 rounded-full
        transition-colors duration-200
        ${checked
          ? "bg-[var(--accent)]"
          : "bg-[var(--bg-hover)]"
        }
        border border-[var(--border-color)]
      `}
    >
      <span
        className={`
          absolute top-0.5 left-0.5 h-[18px] w-[18px]
          rounded-full bg-white shadow-sm
          transition-transform duration-200
          ${checked ? "translate-x-5" : "translate-x-0"}
        `}
      />
    </button>
  );
};

// ==========================================
// REUSABLE SETTINGS CARD
// ==========================================

const SettingsCard = ({ icon: Icon, title, children }) => {
  return (
    <section
      className="
        rounded-2xl border border-[var(--border-color)]
        bg-[var(--bg-card)] p-5 md:p-6
        shadow-[var(--shadow-md)]
      "
    >
      <div className="mb-6 flex items-center gap-3">
        <div
          className="
            flex h-10 w-10 items-center justify-center
            rounded-xl bg-[var(--hover-bg)]
            text-[var(--accent)]
          "
        >
          <Icon size={21} />
        </div>

        <h2 className="text-xl font-semibold text-[var(--text-primary)]">
          {title}
        </h2>
      </div>

      {children}
    </section>
  );
};

// ==========================================
// INPUT STYLING
// ==========================================

const inputClass = `
  w-full rounded-lg border border-[var(--border-color)]
  bg-[var(--bg-input)] px-4 py-2.5
  text-sm text-[var(--text-primary)]
  placeholder:text-[var(--text-muted)]
  outline-none transition
  focus:border-[var(--accent)]
  focus:ring-2 focus:ring-[var(--hover-bg)]
`;

// ==========================================
// MAIN SETTINGS PAGE
// ==========================================

const Settings = () => {
  const [savedSettings, setSavedSettings] = useState(getSavedSettings);
  const [settings, setSettings] = useState(savedSettings);
  const [activeTab, setActiveTab] = useState("profile");
  const [search, setSearch] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const isModified =
    JSON.stringify(settings) !== JSON.stringify(savedSettings);

  // ==========================================
  // THEME MANAGEMENT
  // ==========================================

  useEffect(() => {
    document.documentElement.classList.toggle(
      "light",
      settings.theme === "light"
    );
  }, [settings.theme]);

  // ==========================================
  // UPDATE PROFILE FIELD
  // ==========================================

  const updateField = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSuccess("");
    setError("");
  };

  // ==========================================
  // UPDATE NOTIFICATION
  // ==========================================

  const updateNotification = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: value,
      },
    }));

    setSuccess("");
  };

  // ==========================================
  // PROFILE IMAGE PREVIEW
  // ==========================================

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 1024 * 1024) {
      setError("Please select an image smaller than 1 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updateField("avatar", reader.result);
    };

    reader.readAsDataURL(file);
  };

  // ==========================================
  // SAVE SETTINGS
  // ==========================================

  const handleSave = () => {
    try {
      localStorage.setItem(
        "teamSyncSettings",
        JSON.stringify(settings)
      );

      localStorage.setItem("theme", settings.theme);

      setSavedSettings(settings);
      setError("");
      setSuccess("Settings saved successfully.");
    } catch {
      setError("Unable to save settings. Please try again.");
    }
  };

  // ==========================================
  // DISCARD CHANGES
  // ==========================================

  const handleDiscard = () => {
    setSettings(savedSettings);
    setSuccess("");
    setError("");
  };

  const filteredTabs = settingsTabs.filter((tab) =>
    tab.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[var(--bg-main)] p-4 md:p-8">

      {/* PAGE HEADER */}

      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Workspace Settings
        </h1>

        <p className="mt-2 text-sm text-[var(--text-secondary)] md:text-base">
          Manage your personal profile, preferences, and notifications.
        </p>
      </div>

      {/* SETTINGS SEARCH */}

      <div className="relative mb-6 max-w-md">
        <Search
          size={18}
          className="absolute left-3 top-3 text-[var(--text-muted)]"
        />

        <input
          type="search"
          placeholder="Search settings..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);

            const match = settingsTabs.find((tab) =>
              tab.label.toLowerCase().includes(
                e.target.value.toLowerCase()
              )
            );

            if (match) setActiveTab(match.id);
          }}
          className={`${inputClass} pl-10`}
        />
      </div>

      {/* MAIN LAYOUT */}

      <div className="flex flex-col gap-6 lg:flex-row">

        {/* SETTINGS SIDEBAR */}

        <aside className="w-full shrink-0 lg:w-52">

          <div className="flex gap-2 overflow-x-auto lg:flex-col">

            {filteredTabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`
                  flex items-center gap-3 whitespace-nowrap
                  rounded-xl px-4 py-3 text-left text-sm
                  font-medium transition-all
                  ${activeTab === id
                    ? "bg-[var(--hover-bg)] text-[var(--accent)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]"
                  }
                `}
              >
                <Icon size={19} />
                {label}
              </button>
            ))}

            {filteredTabs.length === 0 && (
              <p className="text-sm text-[var(--text-muted)]">
                No matching settings.
              </p>
            )}

          </div>

        </aside>

        {/* SETTINGS CONTENT */}

        <main className="min-w-0 flex-1 space-y-6">

          {/* PROFILE SETTINGS */}

          {activeTab === "profile" && (
            <SettingsCard icon={UserRound} title="Profile Settings">

              <div className="flex flex-col gap-5 md:flex-row">

                {/* PROFILE IMAGE */}

                <div className="relative h-24 w-24 shrink-0">

                  <div
                    className="
                      flex h-24 w-24 items-center justify-center
                      overflow-hidden rounded-xl
                      border border-[var(--border-color)]
                      bg-[var(--hover-bg)] text-[var(--accent)]
                    "
                  >
                    {settings.avatar ? (
                      <img
                        src={settings.avatar}
                        alt="Profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserRound size={40} />
                    )}
                  </div>

                  <label
                    className="
                      absolute -bottom-2 -right-2
                      flex h-8 w-8 cursor-pointer items-center
                      justify-center rounded-lg
                      bg-[var(--accent)] text-white
                      hover:bg-[var(--accent-hover)]
                    "
                  >
                    <Camera size={16} />

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>

                </div>

                {/* PROFILE FORM */}

                <div className="flex-1 space-y-4">

                  <div className="grid gap-4 md:grid-cols-2">

                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                      >
                        Full Name
                      </label>

                      <input
                        id="fullName"
                        value={settings.name}
                        onChange={(e) =>
                          updateField("name", e.target.value)
                        }
                        placeholder="Enter full name"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                      >
                        Email Address
                      </label>

                      <input
                        id="email"
                        type="email"
                        value={settings.email}
                        onChange={(e) =>
                          updateField("email", e.target.value)
                        }
                        placeholder="Enter email address"
                        className={inputClass}
                      />
                    </div>

                  </div>

                  <div>
                    <label
                      htmlFor="bio"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Bio
                    </label>

                    <textarea
                      id="bio"
                      rows={3}
                      value={settings.bio}
                      onChange={(e) =>
                        updateField("bio", e.target.value)
                      }
                      placeholder="Write a short bio..."
                      className={`${inputClass} resize-y`}
                    />
                  </div>

                </div>

              </div>

            </SettingsCard>
          )}

          {/* APPEARANCE SETTINGS */}

          {activeTab === "appearance" && (
            <SettingsCard icon={Palette} title="Appearance">

              <p className="mb-5 text-sm text-[var(--text-secondary)]">
                Choose your preferred workspace theme.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">

                {[
                  {
                    value: "dark",
                    label: "Dark Mode",
                    description: "Comfortable for low-light environments",
                    icon: Moon,
                  },
                  {
                    value: "light",
                    label: "Light Mode",
                    description: "Bright and clean workspace",
                    icon: Sun,
                  },
                ].map(({ value, label, description, icon: Icon }) => (

                  <button
                    key={value}
                    type="button"
                    aria-pressed={settings.theme === value}
                    onClick={() => updateField("theme", value)}
                    className={`
                      flex items-center gap-3 rounded-xl
                      border-2 p-4 text-left transition-all
                      ${settings.theme === value
                        ? "border-[var(--accent)] bg-[var(--hover-bg)]"
                        : "border-[var(--border-color)] hover:bg-[var(--hover-bg)]"
                      }
                    `}
                  >
                    <Icon
                      size={23}
                      className="shrink-0 text-[var(--accent)]"
                    />

                    <div className="flex-1">
                      <p className="font-semibold text-[var(--text-primary)]">
                        {label}
                      </p>

                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {description}
                      </p>
                    </div>

                    {settings.theme === value && (
                      <Check
                        size={20}
                        className="text-[var(--accent)]"
                      />
                    )}

                  </button>

                ))}

              </div>

            </SettingsCard>
          )}

          {/* NOTIFICATION SETTINGS */}

          {activeTab === "notifications" && (
            <SettingsCard icon={Bell} title="Notification Settings">

              <div className="divide-y divide-[var(--border-color)]">

                {[
                  {
                    key: "email",
                    title: "Email Notifications",
                    description: "Receive important updates through email.",
                    icon: Mail,
                  },
                  {
                    key: "tasks",
                    title: "Task Notifications",
                    description: "Get notified about task assignments and updates.",
                    icon: ClipboardList,
                  },
                  {
                    key: "employees",
                    title: "Employee Notifications",
                    description: "Receive employee and department activity alerts.",
                    icon: Users,
                  },
                  {
                    key: "desktop",
                    title: "Desktop Notifications",
                    description: "Preference for browser-based alerts.",
                    icon: Bell,
                  },
                ].map(({ key, title, description, icon: Icon }) => (

                  <div
                    key={key}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div className="flex items-center gap-3">

                      <Icon
                        size={20}
                        className="shrink-0 text-[var(--text-muted)]"
                      />

                      <div>
                        <h3 className="font-medium text-[var(--text-primary)]">
                          {title}
                        </h3>

                        <p className="mt-1 text-sm text-[var(--text-secondary)]">
                          {description}
                        </p>
                      </div>

                    </div>

                    <ToggleSwitch
                      label={title}
                      checked={settings.notifications[key]}
                      onChange={(value) =>
                        updateNotification(key, value)
                      }
                    />

                  </div>

                ))}

              </div>

            </SettingsCard>
          )}

          {/* SECURITY SETTINGS */}

          {activeTab === "security" && (
            <SettingsCard icon={ShieldCheck} title="Security Settings">

              <div
                className="
                  flex items-start gap-3 rounded-xl
                  border border-[var(--border-color)]
                  bg-[var(--bg-surface)] p-4
                "
              >
                <LockKeyhole
                  size={22}
                  className="shrink-0 text-[var(--accent)]"
                />

                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">
                    Account Security
                  </h3>

                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    Password changes and session management will be
                    available after connecting the security API.
                  </p>
                </div>
              </div>

            </SettingsCard>
          )}

          {/* SUCCESS MESSAGE */}

          {success && (
            <div
              role="status"
              className="
                flex items-center gap-2 rounded-lg
                border border-[var(--success)]
                bg-[var(--bg-card)] p-3 text-[var(--success)]
              "
            >
              <CheckCircle2 size={18} />
              {success}
            </div>
          )}

          {/* ERROR MESSAGE */}

          {error && (
            <p role="alert" className="text-sm text-[var(--danger)]">
              {error}
            </p>
          )}

          {/* ACTION BUTTONS */}

          <div
            className="
              flex flex-wrap items-center justify-end gap-3
              border-t border-[var(--border-color)] pt-5
            "
          >
            <button
              type="button"
              onClick={handleDiscard}
              disabled={!isModified}
              className="
                flex items-center gap-2 rounded-lg
                border border-[var(--border-color)]
                px-4 py-2.5 text-sm font-medium
                text-[var(--text-secondary)]
                transition hover:bg-[var(--hover-bg)]
                disabled:cursor-not-allowed disabled:opacity-50
              "
            >
              <RotateCcw size={16} />
              Discard Changes
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={!isModified}
              className="
                flex items-center gap-2 rounded-lg
                bg-[var(--accent)] px-5 py-2.5
                text-sm font-semibold text-white
                transition hover:bg-[var(--accent-hover)]
                disabled:cursor-not-allowed disabled:opacity-50
              "
            >
              <Save size={16} />
              Save Changes
            </button>

          </div>

        </main>

      </div>

    </div>
  );
};

export default Settings;