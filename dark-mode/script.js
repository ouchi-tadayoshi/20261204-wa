Vue.createApp({
  data() {
    return {
        // 保存されたモードを取得
	    isDark: localStorage.getItem("darkMode") === "true"
    };
  },

  methods: {
    // モードを切り替える
    toggleMode() {
        this.isDark = !this.isDark;

        // 現在のモードを保存
        localStorage.setItem("darkMode", this.isDark);
    }
  }
}).mount("#app");