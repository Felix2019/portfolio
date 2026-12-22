import { defineStore } from "pinia";

export const useMainStore = defineStore("main", {
  state: () => ({ showMenu: false }),
  actions: {
    toggleMenu() {
      this.showMenu = !this.showMenu;
    },
  },
});
