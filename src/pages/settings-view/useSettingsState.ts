import { useEffect, useState } from "react";
import type { AuthUser, ViewMode } from "../../types";
import { deriveUsername, type SettingsTab } from "./settings.data";

export function useSettingsState(
  currentUser: AuthUser | null,
  initialTab: SettingsTab,
  onUpdateProfile: (updates: Partial<AuthUser>) => void,
  showToast: (message: string) => void,
  onNavigate: (view: ViewMode) => void,
) {
  const [activeTab, setActiveTab] = useState<SettingsTab>(initialTab);
  const [fullName, setFullName] = useState(currentUser?.name ?? "");
  const [email, setEmail] = useState(currentUser?.email ?? "");
  const [phone, setPhone] = useState(currentUser?.phone ?? "");
  const [publicName, setPublicName] = useState(currentUser?.name ?? "");
  const [username, setUsername] = useState(currentUser?.username ?? deriveUsername(currentUser?.name ?? ""));
  const [bio, setBio] = useState(currentUser?.bio ?? "");
  const [location, setLocation] = useState(currentUser?.location ?? "");
  const [website, setWebsite] = useState(currentUser?.website ?? "");

  useEffect(() => setActiveTab(initialTab), [initialTab]);
  useEffect(() => {
    setFullName(currentUser?.name ?? "");
    setEmail(currentUser?.email ?? "");
    setPhone(currentUser?.phone ?? "");
    setPublicName(currentUser?.name ?? "");
    setUsername(currentUser?.username ?? deriveUsername(currentUser?.name ?? ""));
    setBio(currentUser?.bio ?? "");
    setLocation(currentUser?.location ?? "");
    setWebsite(currentUser?.website ?? "");
  }, [currentUser]);

  const handleSaveProfile = () => {
    if (!currentUser) {
      showToast("Sign in to save your profile settings.");
      onNavigate("login");
      return;
    }
    onUpdateProfile({
      name: fullName.trim() || currentUser.name,
      email: email.trim() || currentUser.email,
      phone: phone.trim() || currentUser.phone,
    });
  };
  const handleResetProfile = () => {
    setFullName(currentUser?.name ?? "");
    setEmail(currentUser?.email ?? "");
    setPhone(currentUser?.phone ?? "");
    showToast("Profile changes discarded.");
  };
  const handleSavePublicProfile = () => {
    if (!currentUser) {
      showToast("Sign in to save your public profile.");
      onNavigate("login");
      return;
    }
    const cleanedName = publicName.trim() || currentUser.name;
    onUpdateProfile({
      name: cleanedName,
      username: username.trim().replace(/^@+/, "") || deriveUsername(cleanedName),
      bio: bio.trim(),
      location: location.trim(),
      website: website.trim(),
    });
    showToast("Public profile updated successfully.");
  };
  const handleResetPublicProfile = () => {
    setPublicName(currentUser?.name ?? "");
    setUsername(currentUser?.username ?? deriveUsername(currentUser?.name ?? ""));
    setBio(currentUser?.bio ?? "");
    setLocation(currentUser?.location ?? "");
    setWebsite(currentUser?.website ?? "");
    showToast("Public profile changes discarded.");
  };

  return {
    activeTab, setActiveTab, fullName, setFullName, email, setEmail, phone, setPhone,
    publicName, setPublicName, username, setUsername, bio, setBio, location, setLocation,
    website, setWebsite,
    handleSaveProfile, handleResetProfile, handleSavePublicProfile, handleResetPublicProfile,
  };
}
