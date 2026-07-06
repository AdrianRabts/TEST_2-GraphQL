const miembros = [
  {
    id: "1",
    nombre: "Carlos Zambrano",
    correo: "carlos.zambrano@gym.com",
    edad: 24,
    nivel: "Avanzado"
  },
  {
    id: "2",
    nombre: "Maria Suarez",
    correo: "maria.suarez@gym.com",
    edad: 21,
    nivel: "Intermedio"
  },
  {
    id: "3",
    nombre: "Jorge Paredes",
    correo: "jorge.paredes@gym.com",
    edad: 29,
    nivel: "Avanzado"
  },
  {
    id: "4",
    nombre: "Andrea Loor",
    correo: "andrea.loor@gym.com",
    edad: 19,
    nivel: "Principiante"
  }
];

const rutinas = [
  {
    id: "1",
    nombre: "Push Day",
    tipo: "Fuerza",
    duracionMinutos: 75,
    miembroId: "1"
  },
  {
    id: "2",
    nombre: "Pull Day",
    tipo: "Fuerza",
    duracionMinutos: 70,
    miembroId: "1"
  },
  {
    id: "3",
    nombre: "Cardio HIIT",
    tipo: "Cardio",
    duracionMinutos: 40,
    miembroId: "2"
  },
  {
    id: "4",
    nombre: "Leg Day",
    tipo: "Fuerza",
    duracionMinutos: 80,
    miembroId: "3"
  },
  {
    id: "5",
    nombre: "Full Body",
    tipo: "Mixto",
    duracionMinutos: 60,
    miembroId: "4"
  }
];

module.exports = { miembros, rutinas };
