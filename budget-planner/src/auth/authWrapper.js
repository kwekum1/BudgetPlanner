import { reactive, watch } from "vue";
import { createAuth0Client } from "@auth0/auth0-spa-js";

const DEFAULT_REDIRECT_CALLBACK = () =>
  window.history.replaceState({}, document.title, window.location.pathname);

let instance;

export const getInstance = () => instance;

export const useAuth0 = ({
  onRedirectCallback = DEFAULT_REDIRECT_CALLBACK,
  redirectUri = window.location.origin,
  ...options
} = {}) => {
  if (instance) return instance;

  // Local-only stub for browser verification without Auth0 (never enabled in production builds)
  const useLocalAuthStub =
    import.meta.env.DEV && import.meta.env.VITE_LOCAL_AUTH_STUB === "1";

  const authState = reactive({
    loading: true,
    isAuthenticated: false,
    user: {},
    auth0Client: null,
    popupOpen: false,
    error: null,
    async loginWithPopup(o) {
      this.popupOpen = true;
      try {
        await this.auth0Client.loginWithPopup(o);
        this.user = await this.auth0Client.getUser();
        this.isAuthenticated = await this.auth0Client.isAuthenticated();
        this.error = null;
      } catch (e) {
        window.console.error(e);
        this.error = e;
      } finally {
        this.popupOpen = false;
      }
    },
    async handleRedirectCallback() {
      this.loading = true;
      try {
        await this.auth0Client.handleRedirectCallback();
        this.user = await this.auth0Client.getUser();
        this.isAuthenticated = true;
        this.error = null;
      } catch (e) {
        this.error = e;
      } finally {
        this.loading = false;
      }
    },
    loginWithRedirect(o) {
      return this.auth0Client.loginWithRedirect(o);
    },
    getIdTokenClaims(o) {
      return this.auth0Client.getIdTokenClaims(o);
    },
    getTokenSilently(o) {
      return this.auth0Client.getTokenSilently(o);
    },
    getTokenWithPopup(o) {
      return this.auth0Client.getTokenWithPopup(o);
    },
    logout(o) {
      return this.auth0Client.logout(o);
    },
    // Compatibility helper used by authGuard (replaces Vue 2 $watch)
    $watch(source, callback) {
      if (source === "loading") {
        return watch(
          () => this.loading,
          value => callback(value)
        );
      }
      return watch(source, callback);
    }
  });

  instance = authState;

  (async () => {
    if (useLocalAuthStub) {
      authState.auth0Client = {
        loginWithRedirect: async () => {
          authState.isAuthenticated = true;
          authState.user = {
            name: "Local Stub User",
            email: "local-stub@example.com",
            picture: "https://www.gravatar.com/avatar/?d=mp"
          };
        },
        loginWithPopup: async () => {},
        handleRedirectCallback: async () => ({}),
        getUser: async () => authState.user,
        isAuthenticated: async () => authState.isAuthenticated,
        getIdTokenClaims: async () => ({}),
        getTokenSilently: async () => "local-stub-token",
        getTokenWithPopup: async () => "local-stub-token",
        logout: async () => {
          authState.isAuthenticated = false;
          authState.user = {};
        }
      };
      authState.isAuthenticated = true;
      authState.user = {
        name: "Local Stub User",
        email: "local-stub@example.com",
        picture: "https://www.gravatar.com/avatar/?d=mp"
      };
      authState.loading = false;
      return;
    }

    authState.auth0Client = await createAuth0Client({
      domain: options.domain,
      clientId: options.clientId,
      authorizationParams: {
        audience: options.audience,
        redirect_uri: redirectUri
      }
    });

    try {
      if (
        window.location.search.includes("code=") &&
        window.location.search.includes("state=")
      ) {
        const { appState } = await authState.auth0Client.handleRedirectCallback();
        authState.error = null;
        onRedirectCallback(appState);
      }
    } catch (e) {
      authState.error = e;
    } finally {
      authState.isAuthenticated = await authState.auth0Client.isAuthenticated();
      authState.user = await authState.auth0Client.getUser();
      authState.loading = false;
    }
  })();

  return instance;
};

export const Auth0Plugin = {
  install(app, options) {
    app.config.globalProperties.$auth = useAuth0(options);
  }
};
