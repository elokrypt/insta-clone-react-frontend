/*
// :author Marcel 'elokrypt' Bx.
// :email  codex747.fromhell@keemail.me
// :date   12/30/2025, 7:00:06 PM
// :uuid   {0751ec33-707c-46af-8b55-f9503edf0ced}
*/
import axios from "axios";

// We define the base URL of our backend API.
const api = axios.create({
    baseURL: "http://localhost:3000", // Your Fastify backend address
});

export { api };
