import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

import jQuery from "jquery";
import Popper from "popper.js";

// Bootstrap 4 JS expects global jQuery + Popper
(window as Window).$ = (window as Window).jQuery = jQuery;
(window as Window).Popper = Popper;

import "bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

import { library } from "@fortawesome/fontawesome-svg-core";
import {
  faUserSecret,
  faTrash,
  faUser,
  faPowerOff
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { domain, clientId } from "../auth_config.json";
import { Auth0Plugin } from "./auth";
import { toCurrency, VerifyFloat } from "./utils/currency";

library.add(faUserSecret, faTrash, faUser, faPowerOff);

const app = createApp(App);

app.use(Auth0Plugin, {
  domain,
  clientId,
  onRedirectCallback: (appState: { targetUrl?: string } | undefined) => {
    router.push(
      appState && appState.targetUrl
        ? appState.targetUrl
        : window.location.pathname
    );
  }
});

app.component("font-awesome-icon", FontAwesomeIcon);

app.config.globalProperties.toCurrency = toCurrency;
app.config.globalProperties.VerifyFloat = VerifyFloat;
app.mixin({
  methods: {
    toCurrency,
    VerifyFloat
  }
});

app.use(store);
app.use(router);

store.commit("initialiseStore");

store.watch(
  (state, getters) => getters.AllExpenses,
  () => {
    localStorage.setItem(
      "BudgetStoreStateInformation",
      JSON.stringify(store.state)
    );
  }
);

store.watch(
  state => state.incomeInput,
  () => {
    localStorage.setItem(
      "BudgetStoreStateInformation",
      JSON.stringify(store.state)
    );
  }
);

store.subscribe((_mutation, state) => {
  localStorage.setItem("BudgetStoreStateInformation", JSON.stringify(state));
});

app.mount("#app");
