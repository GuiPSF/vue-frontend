import { createStore } from "vuex";
import axios from "axios";

export default createStore({
  state: {
    instantValue2: [
      {
        equipamento: "BOMBA_1",
        vazao: 0,
      },
      {
        equipamento: "BOMBA_2",
        vazao: 0,
      },
      {
        equipamento: "BOMBA_3",
        vazao: 0,
      },
    ],
    selectedEquipment: "-",
  },
  mutations: {
    generateValue(state, value) {
      for (let i = 0; i <= 2; i++) {
        if (state.instantValue2[i].equipamento === state.selectedEquipment) {
          state.instantValue2[i].vazao = value;
          localStorage.setItem(
            "instantValue2",
            JSON.stringify(state.instantValue2)
          );
        }
      }
    },
    loadInstantValue(state, value) {
      state.instantValue2 = value;
    },
    setSelectedEquipment(state, value) {
      state.selectedEquipment = value;
    },
    resetSelectedEquipment(state) {
      state.selectedEquipment = "-";
    },
  },
  actions: {
    generateValue({ commit, state }) {
      const randomNumber = Math.round(Math.random() * 1000.0);
      if (state.selectedEquipment === "-") {
        return alert("Please select an equipment!");
      } else {
        axios({
          method: "post",
          url: "http://45.93.100.195:7005/dados",
          //url: "http://localhost:7005/dados",
          data: {
            equipamento: state.selectedEquipment,
            vazao: randomNumber,
            dataHora: new Date(),
          },
        }).then((response) => {
          commit("generateValue", response.data.vazao);
        });
      }
    },
    loadInstantValue({ commit }) {
      const data = localStorage.getItem("instantValue2");
      if (data) {
        commit("loadInstantValue", JSON.parse(data));
      }
    },
    setSelectedEquipment({ commit }, selectedEquipment) {
      commit("setSelectedEquipment", selectedEquipment);
    },
  },
  modules: {},
});
