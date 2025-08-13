import { Actor, HttpAgent } from "@dfinity/agent";
import { idlFactory as encryptedNotesIdl } from "../declarations/encrypted_notes";
import { canisterIds } from "../declarations/encrypted_notes/canister_ids";

// Use the local canister ID for local development
const agent = new HttpAgent({ host: "http://localhost:8000" });

// Uncomment if using Internet Identity for auth
// import { AuthClient } from "@dfinity/auth-client";

export const encryptedNotesActor = Actor.createActor(encryptedNotesIdl, {
agent,
canisterId: canisterIds.encrypted_notes,
});
