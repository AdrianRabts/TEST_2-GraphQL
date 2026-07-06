Taller GraphQL - Gimnasio v2 (Miembro - Rutina)

API con Node.js y Apollo Server. Caso: gimnasio con Miembro y Rutina (relación 1-N).

Instalacion

npm install
npm start

Servidor en http://localhost:4000

========================================
QUERIES (Consultas / Lectura)
========================================

--- Consulta 1: Listar todos los miembros ---
query {
  miembros {
    id
    nombre
    nivel
    rutinas {
      nombre
      tipo
    }
  }
}

--- Consulta 2: Miembro especifico por ID ---
query {
  miembro(id: "1") {
    nombre
    correo
    edad
  }
}

--- Consulta 3: Solo campos que quieras (flexibility) ---
query {
  miembros {
    nombre
  }
}

--- Consulta 4: Rutina especifica con su miembro ---
query {
  rutina(id: "3") {
    nombre
    duracionMinutos
    miembro {
      nombre
      correo
    }
  }
}

--- Consulta 5: Rutinas por tipo ---
query {
  rutinasPorTipo(tipo: "Fuerza") {
    nombre
    duracionMinutos
  }
}

--- Consulta 6: Miembros por nivel ---
query {
  miembrosPorNivel(nivel: "Avanzado") {
    nombre
    edad
  }
}

--- Consulta 7: Rutinas de un miembro especifico ---
query {
  rutinasPorMiembro(miembroId: "1") {
    nombre
    tipo
    duracionMinutos
  }
}

--- Consulta 8: Miembros mayores a cierta edad ---
query {
  miembrosPorEdad(minima: 22) {
    nombre
    edad
    nivel
  }
}

========================================
MUTATIONS (Crear / Actualizar / Eliminar)
========================================

--- Mutation 1: Crear nuevo miembro ---
mutation {
  crearMiembro(input: {
    nombre: "Luis Ramirez"
    correo: "luis@gym.com"
    edad: 26
    nivel: "Intermedio"
  }) {
    id
    nombre
  }
}

--- Mutation 2: Actualizar miembro existente ---
mutation {
  actualizarMiembro(id: "1", input: {
    nombre: "Carlos Zambrano Actualizado"
    edad: 25
  }) {
    id
    nombre
    edad
  }
}

--- Mutation 3: Eliminar miembro (y sus rutinas) ---
mutation {
  eliminarMiembro(id: "4")
}

--- Mutation 4: Crear nueva rutina ---
mutation {
  crearRutina(input: {
    nombre: "Core y Movilidad"
    tipo: "Mixto"
    duracionMinutos: 45
    miembroId: "2"
  }) {
    id
    nombre
    miembro {
      nombre
    }
  }
}

--- Mutation 5: Actualizar rutina ---
mutation {
  actualizarRutina(id: "5", input: {
    nombre: "Full Body Plus"
    duracionMinutos: 75
  }) {
    id
    nombre
    duracionMinutos
  }
}

--- Mutation 6: Eliminar rutina ---
mutation {
  eliminarRutina(id: "5")
}

========================================
PARA EL PROFE EN VIVO
========================================

Si pide "mostrar solo determinados campos":
-> Simplemente no incluyas el campo en la query
query {
  miembros {
    nombre
    edad
  }
}

Si pide "consultar un registro especifico":
-> Usa el ID con la query apropiada
query {
  miembro(id: "2") {
    nombre
    correo
  }
}

Si pide "filtrar por un valor":
-> Usa los queries de filtro existentes:
   rutinasPorTipo(tipo: "...")
   miembrosPorNivel(nivel: "...")
   rutinasPorMiembro(miembroId: "...")
   miembrosPorEdad(minima: ...)

Si pide "agregar un campo a un miembro":
-> Usa actualizarMiembro
mutation {
  actualizarMiembro(id: "1", input: {
    telefono: "0987654321"
  }) {
    id
    nombre
  }
}

Si pide "crear/eliminar registros":
-> Usa crearMiembro, crearRutina, eliminarMiembro, eliminarRutina

========================================
TIPS IMPORTANTES
========================================

- TODO se hace sin parar el servidor
- Las queries te traen datos, las mutations crean/actualizan/eliminan
- Los filtros ya existen, no necesitas agregarlos
- Los campos son flexibles en GraphQL: pides solo los que necesitas
- Al eliminar un miembro se eliminan todas sus rutinas automaticamente
