import { computed, reactive, watch } from 'vue';

// --- Initialization Functions ---
const getInitialLayoutConfig = () => {
    const storedConfig = localStorage.getItem('layoutConfig');
    if (storedConfig) {
        try {
            return JSON.parse(storedConfig);
        } catch (e) {
            console.error('Failed to parse layoutConfig from localStorage:', e);
        }
    }
    return {
        preset: 'Aura',
        primary: 'emerald',
        surface: null,
        darkTheme: false,
        menuMode: 'static'
    };
};

const getInitialLayoutState = () => {
    const storedState = localStorage.getItem('layoutState');
    if (storedState) {
        try {
            return JSON.parse(storedState);
        } catch (e) {
            console.error('Failed to parse layoutState from localStorage:', e);
        }
    }
    return {
        staticMenuDesktopInactive: false,
        overlayMenuActive: false,
        profileSidebarVisible: false,
        configSidebarVisible: false,
        staticMenuMobileActive: false,
        menuHoverActive: false,
        activeMenuItem: null
    };
};

// --- Reactive State Objects ---
const layoutConfig = reactive(getInitialLayoutConfig());
const layoutState = reactive(getInitialLayoutState());

// --- Watchers for State Persistence ---
watch(
    () => layoutConfig,
    (newConfig) => {
        localStorage.setItem('layoutConfig', JSON.stringify(newConfig));
    },
    { deep: true }
);

watch(
    () => layoutState,
    (newState) => {
        localStorage.setItem('layoutState', JSON.stringify(newState));
    },
    { deep: true }
);

// --- The Composable Function ---
export function useLayout() {
    const changeTheme = (themeName, color) => {
        const primaryLink = document.getElementById('primary-link');
        const themeLink = document.getElementById('theme-link');

        if (primaryLink) {
            primaryLink.href = `/themes/${themeName}/theme-${color}/theme.css`;
        }
        if (themeLink) {
            themeLink.href = `/themes/${themeName}/theme.css`;
        }
    };

    const setActiveMenuItem = (item) => {
        layoutState.activeMenuItem = item.value || item;
    };

    const executeDarkModeToggle = () => {
        layoutConfig.darkTheme = !layoutConfig.darkTheme;
        document.documentElement.classList.toggle('app-dark', layoutConfig.darkTheme);
    };

    const toggleDarkMode = () => {
        if (!document.startViewTransition) {
            executeDarkModeToggle();
            return;
        }

        document.startViewTransition(() => executeDarkModeToggle(event));
    };

    const toggleMenu = () => {
        if (layoutConfig.menuMode === 'overlay') {
            layoutState.overlayMenuActive = !layoutState.overlayMenuActive;
        }

        if (window.innerWidth > 991) {
            layoutState.staticMenuDesktopInactive = !layoutState.staticMenuDesktopInactive;
        } else {
            layoutState.staticMenuMobileActive = !layoutState.staticMenuMobileActive;
        }
    };

    const isSidebarActive = computed(() => layoutState.overlayMenuActive || layoutState.staticMenuMobileActive);
    const isDarkTheme = computed(() => layoutConfig.darkTheme);
    const getPrimary = computed(() => layoutConfig.primary);
    const getSurface = computed(() => layoutConfig.surface);

    // Initial theme application based on loaded config
    watch(() => [layoutConfig.primary, layoutConfig.preset], ([primary, preset]) => {
        if (primary && preset) {
            changeTheme(preset, primary);
        }
    }, { immediate: true });

    watch(() => layoutConfig.darkTheme, (isDark) => {
        document.documentElement.classList.toggle('app-dark', isDark);
    }, { immediate: true });

    return {
        layoutConfig,
        layoutState,
        toggleMenu,
        isSidebarActive,
        isDarkTheme,
        getPrimary,
        getSurface,
        setActiveMenuItem,
        toggleDarkMode,
        changeTheme
    };
}
