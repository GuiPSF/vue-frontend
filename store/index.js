import { createStore } from "vuex";
import axios from "axios";

export default createStore({
  state: {
    instantValue: 0,
    values: [],
  },
  mutations: {
    generateValue(state, value) {
      state.instantValue = value;
      localStorage.setItem("instantValue", state.instantValue);
    },

    loadInstantValue(state, value) {
      console.log(value);
      state.instantValue = value;
    },
  },
  actions: {
    generateValue({ commit }, selectedEquipment) {
      const randomNumber = Math.round(Math.random() * 1000.0);
      axios({
        method: "post",
        url: "http://localhost:7005/dados",
        data: {
          equipamento: selectedEquipment,
          vazao: randomNumber,
          dataHora: new Date(),
        },
      }).then((response) => {
        console.log(response);
        commit("generateValue", response.data.vazao);
      });
    },
    loadInstantValue({ commit }) {
      if (localStorage.getItem("instantValue")) {
        commit("loadInstantValue", localStorage.getItem("instantValue"));
      }
    },
  },
  modules: {},
});
