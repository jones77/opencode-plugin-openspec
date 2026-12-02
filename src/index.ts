import { Agent, Plugin } from "@opencode/plugin";
import { OPENSPEC_AGENT_PERMISSIONS } from "./permissions";
import { OPENSPEC_SYSTEM_PROMPT } from "./prompts";
import { isOpenSpecProject } from "./utils/detection";

export default Plugin.define({
  id: "opencode-plugin-openspec",

  async setup(ctx) {
    // The agent exists only in locations that hold an OpenSpec project.
    if (!isOpenSpecProject({ directory: ctx.location.directory })) {
      return;
    }

    await ctx.agent.transform((editor) => {
      editor.update("openspec-plan", (agent) => {
        agent.name = Agent.Name.make("openspec-plan");
        agent.description =
          "OpenSpec Architect - Plan and specify software architecture.";
        agent.mode = "primary";
        agent.system = OPENSPEC_SYSTEM_PROMPT;
        agent.color = "#FF6B6B";
        agent.permissions = OPENSPEC_AGENT_PERMISSIONS;
      });
    });
  },
});
