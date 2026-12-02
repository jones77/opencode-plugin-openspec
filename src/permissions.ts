export type PermissionRule = {
  action: string;
  resource: string;
  effect: "allow" | "deny" | "ask";
};

/**
 * V2 permission rules for the openspec-plan agent.
 *
 * V2 uses a flat, ordered ruleset. The last matching rule wins, so every
 * broad rule comes before its narrow exceptions.
 */
export const OPENSPEC_AGENT_PERMISSIONS: PermissionRule[] = [
  // --- Read ---
  // Full read access; the agent is trusted with the whole project.
  { action: "read", resource: "*", effect: "allow" },

  // --- Exploration tools (read-only, no side effects) ---
  { action: "glob", resource: "*", effect: "allow" },
  { action: "grep", resource: "*", effect: "allow" },

  // --- Web and search ---
  { action: "webfetch", resource: "*", effect: "allow" },
  { action: "websearch", resource: "*", effect: "allow" },

  // --- Agent tooling ---
  { action: "subagent", resource: "*", effect: "allow" },
  { action: "skill", resource: "*", effect: "allow" },
  { action: "question", resource: "*", effect: "allow" },

  // --- Safety guards ---
  { action: "external_directory", resource: "*", effect: "ask" },
  // Code Mode can run tools without a visible tool call. Keep it off.
  { action: "execute", resource: "*", effect: "deny" },

  // --- Edit: deny everything, allow only spec files ---
  // The "*" deny must come first; the later rules override it.
  { action: "edit", resource: "*", effect: "deny" },
  { action: "edit", resource: "project.md", effect: "allow" },
  { action: "edit", resource: "AGENTS.md", effect: "allow" },
  { action: "edit", resource: "openspec/**", effect: "allow" },
  { action: "edit", resource: "specs/**", effect: "allow" },

  // --- Shell: deny all by default, allow read-only filesystem and git reads ---
  { action: "shell", resource: "*", effect: "deny" },
  { action: "shell", resource: "openspec", effect: "allow" },
  { action: "shell", resource: "openspec *", effect: "allow" },
  { action: "shell", resource: "grep *", effect: "allow" },
  { action: "shell", resource: "ls", effect: "allow" },
  { action: "shell", resource: "ls *", effect: "allow" },
  { action: "shell", resource: "cat *", effect: "allow" },
  { action: "shell", resource: "find *", effect: "allow" },
  { action: "shell", resource: "echo", effect: "allow" },
  { action: "shell", resource: "echo *", effect: "allow" },
  { action: "shell", resource: "pwd", effect: "allow" },
  { action: "shell", resource: "which *", effect: "allow" },
  { action: "shell", resource: "env", effect: "allow" },
  { action: "shell", resource: "printenv *", effect: "allow" },
  { action: "shell", resource: "git status*", effect: "allow" },
  { action: "shell", resource: "git log*", effect: "allow" },
  { action: "shell", resource: "git diff*", effect: "allow" },
  { action: "shell", resource: "git show*", effect: "allow" },
];
