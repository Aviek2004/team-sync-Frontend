import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  UserRound,
  Palette,
  Bell,
  ShieldCheck,
  Moon,
  Sun,
  Search,
  Check,
  LockKeyhole,
} from "lucide-react";
import { setTheme } from "../../../../shared/state/themeSlice";
import NotConnectedNotice from "../../../../shared/ui/NotConnectedNotice";
import ProfileSettings from "../components/ProfileSettings";

// ==========================================
// SETTINGS NAVIGATION
// ==========================================

const settingsTabs = [
  { id: "profile", label: "Profile Settings", icon: UserRound },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: ShieldCheck },
];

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
// MAIN SETTINGS PAGE
// ==========================================

const Settings = () => {
  let dispatch = useDispatch();
  let { mode } = useSelector((store) => store.theme);
  const [activeTab, setActiveTab] = useState("profile");
  const [search, setSearch] = useState("");

  const filterTabs = (text) =>
    settingsTabs.filter((tab) =>
      tab.label.toLowerCase().includes(text.trim().toLowerCase()),
    );
  let filteredTabs = filterTabs(search);

  const handleSearch = (e) => {
    setSearch(e.target.value);

    let matches = filterTabs(e.target.value);
    if (matches.length && !matches.some((tab) => tab.id === activeTab)) {
      setActiveTab(matches[0].id);
    }
  };

  return (
    <div className="min-h-full bg-[var(--bg-main)] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        {/* PAGE HEADER */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            Workspace Settings
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Manage your profile and preferences.
          </p>
        </div>

        {/* SETTINGS SEARCH */}
        <div className="relative mb-6 max-w-md">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
          />
          <input
            type="search"
            aria-label="Search settings"
            placeholder="Search settings..."
            value={search}
            onChange={handleSearch}
            className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]"
          />
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          {/* SETTINGS SIDEBAR */}
          <nav aria-label="Settings" className="w-full shrink-0 lg:w-52">
            <div className="flex gap-2 overflow-x-auto p-0.5 lg:flex-col">
              {filteredTabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  aria-current={activeTab === id ? "true" : undefined}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-left text-sm font-medium transition-all ${
                    activeTab === id
                      ? "bg-[var(--hover-bg)] text-[var(--accent)]"
                      : "text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]"
                  }`}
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
          </nav>

          {/* SETTINGS CONTENT */}
          <div className="min-w-0 flex-1 space-y-6">
            {activeTab === "profile" && (
              <SettingsCard icon={UserRound} title="Profile Settings">
                <ProfileSettings />
              </SettingsCard>
            )}

            {activeTab === "appearance" && (
              <SettingsCard icon={Palette} title="Appearance">
                <p className="mb-5 text-sm text-[var(--text-secondary)]">
                  Choose your theme. It is saved in this browser.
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
                      aria-pressed={mode === value}
                      onClick={() => dispatch(setTheme(value))}
                      className={`
                      flex items-center gap-3 rounded-xl
                      border-2 p-4 text-left transition-all
                      ${
                        mode === value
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

                      {mode === value && (
                        <Check size={20} className="text-[var(--accent)]" />
                      )}
                    </button>
                  ))}
                </div>
              </SettingsCard>
            )}

            {activeTab === "notifications" && (
              <SettingsCard icon={Bell} title="Notification Settings">
                <NotConnectedNotice>
                  TeamSync doesn&apos;t send notifications yet, so there is
                  nothing to turn on or off.
                </NotConnectedNotice>
              </SettingsCard>
            )}

            {activeTab === "security" && (
              <SettingsCard icon={ShieldCheck} title="Security Settings">
                <div className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4">
                  <LockKeyhole
                    size={22}
                    className="shrink-0 text-[var(--accent)]"
                  />
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)]">
                      Password and sessions
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      Changing your password isn&apos;t available yet. To end
                      this session, use Log out at the top of the page.
                    </p>
                  </div>
                </div>
              </SettingsCard>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
