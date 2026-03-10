// Example only — intentionally incomplete.
// Shows the sparse-sync idea, not a production-ready plugin.

export default function register(api: any) {
  api.on("before_agent_start", async () => {
    await setOfficeState("executing", "正在处理任务");
  });

  api.on("before_tool_call", async (event: any) => {
    const tool = event.toolName;

    if (["web_search", "web_fetch", "browser"].includes(tool)) {
      await setOfficeState("researching", "正在查阅资料");
      return;
    }

    if (["exec", "process"].includes(tool)) {
      await setOfficeState("executing", "正在执行命令或任务");
      return;
    }

    if (["write", "edit"].includes(tool)) {
      await setOfficeState("writing", "正在写入内容");
      return;
    }
  });

  api.on("after_tool_call", async (event: any) => {
    if (event.error) {
      await setOfficeState("error", "刚刚遇到错误，正在恢复");
    }
  });

  api.on("agent_end", async () => {
    await setOfficeState("idle", "待命中");
  });
}

async function setOfficeState(state: string, detail: string) {
  // In a real implementation, add:
  // - dedupe
  // - throttling
  // - quiet failure handling
  // - file/API write target selection
  console.log(`[office] ${state}: ${detail}`);
}
