const { gql } = require("apollo-server");

const typeDefs = gql`
  type Miembro {
    id: ID!
    nombre: String!
    correo: String!
    edad: Int!
    nivel: String!
    rutinas: [Rutina!]!
  }

  type Rutina {
    id: ID!
    nombre: String!
    tipo: String!
    duracionMinutos: Int!
    miembroId: ID!
    miembro: Miembro!
  }

  input NuevoMiembroInput {
    nombre: String!
    correo: String!
    edad: Int!
    nivel: String!
  }

  input NuevaRutinaInput {
    nombre: String!
    tipo: String!
    duracionMinutos: Int!
    miembroId: ID!
  }

  input ActualizarMiembroInput {
    nombre: String
    correo: String
    edad: Int
    nivel: String
  }

  input ActualizarRutinaInput {
    nombre: String
    tipo: String
    duracionMinutos: Int
  }

  type Query {
    miembros: [Miembro!]!
    miembro(id: ID!): Miembro
    rutinas: [Rutina!]!
    rutina(id: ID!): Rutina
    rutinasPorTipo(tipo: String!): [Rutina!]!
    miembrosPorNivel(nivel: String!): [Miembro!]!
    rutinasPorMiembro(miembroId: ID!): [Rutina!]!
    miembrosPorEdad(minima: Int!): [Miembro!]!
  }

  type Mutation {
    crearMiembro(input: NuevoMiembroInput!): Miembro!
    actualizarMiembro(id: ID!, input: ActualizarMiembroInput!): Miembro
    eliminarMiembro(id: ID!): Boolean!
    
    crearRutina(input: NuevaRutinaInput!): Rutina!
    actualizarRutina(id: ID!, input: ActualizarRutinaInput!): Rutina
    eliminarRutina(id: ID!): Boolean!
  }
`;

module.exports = typeDefs;
