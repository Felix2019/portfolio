import { defineStore } from "pinia";

export const useMainStore = defineStore("main", {
  state: () => ({ showMenu: false }),
  getters: {
    doubleCount: (state) => state.showMenu,
  },
  actions: {
    toggleMenu() {
      this.showMenu = !this.showMenu;
    },
  },
});
