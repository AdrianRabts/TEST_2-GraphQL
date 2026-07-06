const { miembros, rutinas } = require("./data");

let siguienteMiembroId = miembros.length + 1;
let siguienteRutinaId = rutinas.length + 1;

const resolvers = {
  Query: {
    miembros: () => miembros,
    miembro: (_, { id }) => miembros.find((m) => m.id === id),
    rutinas: () => rutinas,
    rutina: (_, { id }) => rutinas.find((r) => r.id === id),
    rutinasPorTipo: (_, { tipo }) =>
      rutinas.filter((r) => r.tipo.toLowerCase() === tipo.toLowerCase()),
    miembrosPorNivel: (_, { nivel }) =>
      miembros.filter((m) => m.nivel.toLowerCase() === nivel.toLowerCase()),
    rutinasPorMiembro: (_, { miembroId }) =>
      rutinas.filter((r) => r.miembroId === miembroId),
    miembrosPorEdad: (_, { minima }) =>
      miembros.filter((m) => m.edad >= minima)
  },

  Mutation: {
    crearMiembro: (_, { input }) => {
      const nuevoMiembro = {
        id: String(siguienteMiembroId++),
        ...input
      };
      miembros.push(nuevoMiembro);
      return nuevoMiembro;
    },

    actualizarMiembro: (_, { id, input }) => {
      const miembro = miembros.find((m) => m.id === id);
      if (!miembro) return null;
      Object.assign(miembro, input);
      return miembro;
    },

    eliminarMiembro: (_, { id }) => {
      const indiceMiembro = miembros.findIndex((m) => m.id === id);
      if (indiceMiembro === -1) return false;
      miembros.splice(indiceMiembro, 1);
      const indiceRutinas = rutinas.filter((r) => r.miembroId === id);
      indiceRutinas.forEach((r) => {
        const idx = rutinas.indexOf(r);
        if (idx !== -1) rutinas.splice(idx, 1);
      });
      return true;
    },

    crearRutina: (_, { input }) => {
      const nuevaRutina = {
        id: String(siguienteRutinaId++),
        ...input
      };
      rutinas.push(nuevaRutina);
      return nuevaRutina;
    },

    actualizarRutina: (_, { id, input }) => {
      const rutina = rutinas.find((r) => r.id === id);
      if (!rutina) return null;
      Object.assign(rutina, input);
      return rutina;
    },

    eliminarRutina: (_, { id }) => {
      const indice = rutinas.findIndex((r) => r.id === id);
      if (indice === -1) return false;
      rutinas.splice(indice, 1);
      return true;
    }
  },

  Miembro: {
    rutinas: (miembro) => rutinas.filter((r) => r.miembroId === miembro.id)
  },

  Rutina: {
    miembro: (rutina) => miembros.find((m) => m.id === rutina.miembroId)
  }
};

module.exports = resolvers;
