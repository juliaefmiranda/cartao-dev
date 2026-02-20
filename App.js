import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { FontAwesome } from "@expo/vector-icons";
import { MaterialIcons } from "@expo/vector-icons";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.sombra}>
        <View style={styles.box}>
          <Image
            source={require("./assets/euegabi.jpeg")}
            style={styles.imagem}
          ></Image>
          <Text style={styles.titulo}>Dev Junior</Text>
          <Text style={styles.subtitulo}>Full Stack Developer</Text>

          <View style={styles.icones}>
            <AntDesign name="github" size={40} color="black" />
            <FontAwesome name="linkedin-square" size={40} color="black" />
            <MaterialIcons name="email" size={40} color="black" />
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.fText}>JULIA MIRANDA - REACT NATIVE 2026</Text>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(255, 255, 255)",
    alignItems: "center",
    justifyContent: "space-between"
  },

  box: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.97)",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.97)",
    borderRadius: 18,
    paddingHorizontal: 60,
    paddingVertical: 25,
  },

  imagem: {
    width: 150,
    height: 150,
    borderRadius: 70,
    marginBottom: 18,
  },

  titulo: {
    fontWeight: "800",
    fontSize: 30,
  },

  subtitulo: {
    fontSize: 20,
    margin: 10,
  },

  sombra: {
    marginTop: 130,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.97)",

    shadowColor: "rgba(221, 50, 50, 0.97)",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 18,

    elevation: 10,
  },

  icones: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 30,
    marginTop: 20,
  },

  footer: {
  position: "absolute",
  bottom: 0,
  width: "100%",
  padding: 20,
  alignItems: "center",
  backgroundColor: "rgba(255, 229, 229, 0.97)"
  }
});
