import { createStore } from "vuex";
import axios from "axios";

export default createStore({
  state: {
    instantValue: 0,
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
    values: [],
    selectedEquipment: "-",
  },
  mutations: {
    generateValue(state, value) {
      for (var i = 0; i <= 2; i++) {
        if (state.instantValue2[i].equipamento === state.selectedEquipment) {
          state.instantValue2[i].vazao = value;
          localStorage.setItem(
            "instantValue2",
            JSON.stringify(state.instantValue2)
          );
        }
      }
      state.instantValue = value;
      localStorage.setItem("instantValue", state.instantValue);
    },

    loadInstantValue(state, value) {
      console.log(value);
      state.instantValue = value;
    },
    setSelectedEquipment(state, value) {
      state.selectedEquipment = value;
    },
  },
  actions: {
    generateValue({ commit }, selectedEquipment) {
      const randomNumber = Math.round(Math.random() * 1000.0);
      if (selectedEquipment === "-") {
        return alert("Please select an equipment!");
      } else {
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
          //console.log(this.state.instantValue2);
          //
          // state.instantValue2.forEach((item, index) => {
          //   if (item.equipamento[index] === selectedEquipment) {
          //     item.vazao[index] = response.data.vazao;
          //     console.log(item.vazao[index]);
          //   }
          // });
          commit("generateValue", response.data.vazao);
        });
      }
    },
    loadInstantValue({ commit }) {
      if (localStorage.getItem("instantValue")) {
        commit("loadInstantValue", localStorage.getItem("instantValue"));
      }
    },
    setSelectedEquipment({ commit }, selectedEquipment) {
      commit("setSelectedEquipment", selectedEquipment);
    },
  },
  modules: {},
});
