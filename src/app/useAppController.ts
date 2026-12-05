import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { AUTH_GATES_ENABLED } from "../config";
import type {
  AffiliateApplication,
  AffiliateProfile,
  AppNotification,
  AuthUser,
  CreatorPlanType,
  LibraryItem,
  Product,
  RecentActivityItem,
  ThemeMode,
  UserRole,
  ViewMode,
} from "../types";
import { useLogout } from "../features/auth/hooks/useLogout";
import { useRestoreSession } from "../features/auth/hooks/useRestoreSession";
import { useUpdateProfile } from "../features/users/hooks/useUpdateProfile";
import type { UpdateProfilePayload } from "../features/users/types";
import {
  useAffiliateApplications,
  useAffiliateProfile,
  useApplyToCampaign,
  useAvailableCampaigns,
} from "../features/affiliate";
import { useCreateProduct, useProducts } from "../features/products";
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from "../features/notifications";
import { useLibrary } from "../features/checkout";
import { useCreatorPlan, useUpdateCreatorPlan } from "../features/creator";
import { createLibraryItem } from "./appController.data";
import {
  toUiAffiliateProfile,
  toUiApplication,
  toUiAuthUser,
  toUiCreatorPlan,
  toUiLibraryItem,
  toUiNotification,
  toUiProduct,
} from "./adapters";

const THEME_STORAGE_KEY = "kove-theme";

function getStoredTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";

  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (storedTheme === "light" || storedTheme === "dark" || storedTheme === "system") {
      return storedTheme;
    }
  } catch (error) {
    console.warn("Unable to read the saved theme preference.", error);
  }

  return "light";
}

export function useAppController() {
  const [currentView, setCurrentView] = useState<ViewMode>("landing");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [recentActivities, setRecentActivities] = useState<RecentActivityItem[]>([]);
  const [localLibraryItems, setLocalLibraryItems] = useState<LibraryItem[]>([]);
  const [savedProductIds, setSavedProductIds] = useState<string[]>([]);
  const [buyerEmail, setBuyerEmail] = useState("");
  const [checkoutAffiliateHandle, setCheckoutAffiliateHandle] = useState("@chidi_growth");
  const [theme, setTheme] = useState<ThemeMode>(getStoredTheme);
  const [workspace, setWorkspace] = useState<"creator" | "affiliate">("creator");
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalRole, setAuthModalRole] = useState<UserRole>("creator");
  const [authModalMode, setAuthModalMode] = useState<"signin" | "register">("signin");
  const [creatorActiveTab, setCreatorActiveTab] = useState<"overview" | "products" | "tracking-links" | "payouts">("overview");
  const [affiliateActiveTab, setAffiliateActiveTab] = useState<"overview" | "payouts">("overview");
  const [isCreateProductOpen, setIsCreateProductOpen] = useState(false);
  const [isMobileModalOpen, setIsMobileModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { session: restoredSession } = useRestoreSession();

  const isAuthed = Boolean(currentUser);
  const isAffiliate = currentUser?.role === "affiliate";
  const isCreator = currentUser?.role === "creator";

  const productsQuery = useProducts({ pageSize: 100 });
  const campaignsQuery = useAvailableCampaigns({ pageSize: 100 });
  const applicationsQuery = useAffiliateApplications(
    { pageSize: 100 },
    { enabled: isAffiliate },
  );
  const affiliateProfileQuery = useAffiliateProfile({ enabled: isAffiliate });
  const notificationsQuery = useNotifications({}, { enabled: isAuthed });
  const libraryQuery = useLibrary({}, { enabled: isAuthed });
  const creatorPlanQuery = useCreatorPlan({ enabled: isCreator });

  const applyMutation = useApplyToCampaign();
  const createProductMutation = useCreateProduct();
  const updateProfileMutation = useUpdateProfile();
  const updatePlanMutation = useUpdateCreatorPlan();
  const markReadMutation = useMarkNotificationRead();
  const markAllReadMutation = useMarkAllNotificationsRead();
  const logoutMutation = useLogout();

  const products = useMemo(
    () => productsQuery.data?.items.map(toUiProduct) ?? [],
    [productsQuery.data],
  );

  const applications = useMemo(
    () => applicationsQuery.data?.items.map(toUiApplication) ?? [],
    [applicationsQuery.data],
  );

  const affiliates = useMemo<AffiliateProfile[]>(
    () =>
      affiliateProfileQuery.data
        ? [toUiAffiliateProfile(affiliateProfileQuery.data)]
        : [],
    [affiliateProfileQuery.data],
  );

  const notifications = useMemo<AppNotification[]>(
    () => notificationsQuery.data?.map(toUiNotification) ?? [],
    [notificationsQuery.data],
  );

  const remoteLibraryItems = useMemo(
    () => libraryQuery.data?.map(toUiLibraryItem) ?? [],
    [libraryQuery.data],
  );

  const libraryItems = useMemo(() => {
    const localOnly = localLibraryItems.filter(
      (local) =>
        !remoteLibraryItems.some(
          (remote) => remote.productId === local.productId,
        ),
    );
    return [...localOnly, ...remoteLibraryItems];
  }, [localLibraryItems, remoteLibraryItems]);

  const creatorPlan = useMemo<CreatorPlanType>(
    () => toUiCreatorPlan(creatorPlanQuery.data),
    [creatorPlanQuery.data],
  );

  const activities = useMemo<RecentActivityItem[]>(() => {
    if (recentActivities.length > 0) return recentActivities;

    return products.slice(0, 4).map((product, index) => ({
      id: `activity-${product.id}-${index}`,
      type: "publish",
      title:
        product.status === "published"
          ? "Product published"
          : "Product submitted for review",
      timestamp: product.publishedDate,
      detail: `${product.title} · ${product.commissionRate}% affiliate rate`,
    }));
  }, [products, recentActivities]);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      const isDark = theme === "dark" || (theme === "system" && systemTheme.matches);
      const root = document.documentElement;
      root.classList.toggle("dark", isDark);
      root.dataset.theme = isDark ? "dark" : "light";
      root.style.colorScheme = isDark ? "dark" : "light";
    };

    applyTheme();
    if (theme !== "system") return;

    systemTheme.addEventListener("change", applyTheme);
    return () => systemTheme.removeEventListener("change", applyTheme);
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.error("Unable to save the theme preference.", error);
    }
  }, [theme]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3200);
  };

  useEffect(() => {
    if (!restoredSession) return;
    setCurrentUser(
      (previous) =>
        previous ??
        toUiAuthUser(restoredSession.user, restoredSession.accessToken),
    );
  }, [restoredSession]);

  useEffect(() => {
    if (currentView === "creator-studio") setWorkspace("creator");
    if (currentView === "affiliate-dashboard") setWorkspace("affiliate");
  }, [currentView]);

  useEffect(() => {
    if (currentUser?.role === "affiliate" && currentView === "creator-studio") {
      setCurrentView("affiliate-dashboard");
      showToast("Affiliate accounts can only access affiliate pages.");
    }
  }, [currentUser, currentView]);

  useEffect(() => {
    if (!selectedProduct && products.length > 0) {
      setSelectedProduct(products[0]);
    }
  }, [products, selectedProduct]);

  const openAuth = (role: UserRole = "creator", mode: "signin" | "register" = "signin") => {
    setCurrentView(mode === "register" ? "signup" : "login");
  };

  const setCreatorPlan = (plan: CreatorPlanType) => {
    updatePlanMutation.mutate({ plan });
  };

  const handleSignUpSuccess = (user: AuthUser, chosenPlan?: CreatorPlanType) => {
    setCurrentUser(user);
    showToast(`Account successfully created & phone verified! Welcome, ${user.name}`);
    if (user.role === "creator") {
      if (chosenPlan) setCreatorPlan(chosenPlan);
      setWorkspace("creator");
      setCurrentView("creator-studio");
    } else {
      setWorkspace("affiliate");
      setCurrentView("affiliate-dashboard");
    }
  };

  const handleLoginSuccess = (user: AuthUser) => {
    setCurrentUser(user);
    if (user.role === "creator") {
      setWorkspace("creator");
      setCurrentView("creator-studio");
    } else {
      setWorkspace("affiliate");
      setCurrentView("affiliate-dashboard");
    }
  };

  const handleSignOut = () => {
    logoutMutation.mutate();
    setCurrentUser(null);
    setSelectedProduct(null);
    setLocalLibraryItems([]);
    showToast("Signed out of KOVE. Please sign in or register to access workspace.");
    setCurrentView("landing");
  };

  const handleUpdateProfile = (updates: Partial<AuthUser>) => {
    if (!currentUser) return;

    setCurrentUser({ ...currentUser, ...updates });

    const payload: UpdateProfilePayload = {};
    if (updates.name !== undefined) payload.name = updates.name;
    if (updates.email !== undefined) payload.email = updates.email;
    if (updates.phone !== undefined) payload.phone = updates.phone;
    if (updates.username !== undefined) payload.username = updates.username;
    if (updates.bio !== undefined) payload.bio = updates.bio;
    if (updates.location !== undefined) payload.location = updates.location;
    if (updates.website !== undefined) payload.website = updates.website;
    if (updates.avatar !== undefined) payload.avatar = updates.avatar;

    updateProfileMutation.mutate(payload, {
      onSuccess: (user) => {
        setCurrentUser(toUiAuthUser(user, currentUser.token));
        showToast("Profile settings saved successfully.");
      },
    });
  };

  const handleToggleSave = (productId: string) => {
    setSavedProductIds((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId],
    );
  };

  const handleOpenNotification = (id: string) => {
    markReadMutation.mutate(id);
  };

  const handleMarkAllNotificationsRead = () => {
    markAllReadMutation.mutate();
  };

  const handleApplyToPromote = (product: Product) => {
    if (!currentUser) {
      showToast("Please sign up or sign in with your phone to apply.");
      setCurrentView(AUTH_GATES_ENABLED ? "signup" : "login");
      return;
    }

    if (currentUser.role !== "affiliate") {
      showToast("Sign in with an affiliate account to apply to campaigns.");
      return;
    }

    const campaign = campaignsQuery.data?.items.find(
      (candidate) => candidate.productId === product.id,
    );

    if (!campaign) {
      showToast("This product isn't accepting affiliate applications yet.");
      return;
    }

    applyMutation.mutate({ campaignId: campaign.id });
    setCurrentView("affiliate-dashboard");
  };

  const handleBuyFromAffiliate = (product: Product, affiliateHandle: string) => {
    setSelectedProduct(product);
    setCheckoutAffiliateHandle(affiliateHandle);
    setCurrentView("checkout");
  };

  const handleCreateProduct = (product: Product) => {
    createProductMutation.mutate(
      {
        title: product.title,
        description: product.description,
        category: product.category,
        subCategory: product.subCategory,
        format: product.format,
        price: product.price,
        commissionRate: product.commissionRate,
        coverImage: product.coverImage,
        galleryImages: product.galleryImages,
        features: product.features,
        requirements: product.requirements,
        videoUrl: product.videoUrl,
        audioUrl: product.audioUrl,
        instantDownload: product.instantDownload,
      },
      {
        onSuccess: (created) => {
          setSelectedProduct(toUiProduct(created));
          setRecentActivities((previous) => [{
            id: `act-${Date.now()}`,
            type: "publish",
            title: "Product submitted for review",
            timestamp: "Just now",
            detail: `${created.title} is in review with ${created.commissionRate}% affiliate rate`,
          }, ...previous]);
          setCreatorActiveTab("products");
          setCurrentView("creator-studio");
        },
      },
    );
  };

  const handleCompletePurchase = (product: Product, email: string) => {
    setBuyerEmail(email);
    setLocalLibraryItems((previous) => [createLibraryItem(product), ...previous]);
  };

  const handleRequestPayoutSuccess = (amount: number) => {
    setRecentActivities((previous) => [{
      id: `act-${Date.now()}`,
      type: "payout",
      title: "Payout requested",
      timestamp: "Just now",
      amount: `₦${amount.toLocaleString()}`,
      detail: "Direct transfer queued for GTBank •••• 1234",
    }, ...previous]);
  };

  return {
    state: {
      currentView, products, selectedProduct, applications, notifications, libraryItems, recentActivities: activities,
      savedProductIds, buyerEmail, affiliates, checkoutAffiliateHandle,
      creatorPlan, theme, workspace, currentUser, isAuthModalOpen, authModalRole, authModalMode,
      creatorActiveTab, affiliateActiveTab, isCreateProductOpen, isMobileModalOpen, toastMessage,
    },
    actions: {
      setCurrentView, setSelectedProduct, setCreatorPlan, setTheme, setCreatorActiveTab, setAffiliateActiveTab, setWorkspace,
      setIsAuthModalOpen, setIsCreateProductOpen, setIsMobileModalOpen,
      openAuth, showToast, handleSignUpSuccess, handleLoginSuccess, handleSignOut,
      handleUpdateProfile, handleToggleSave, handleApplyToPromote,
      handleOpenNotification, handleMarkAllNotificationsRead,
      handleBuyFromAffiliate, handleCreateProduct,
      handleCompletePurchase, handleRequestPayoutSuccess,
    },
  };
}
