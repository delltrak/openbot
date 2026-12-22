import { z } from "zod";
import { advertisedJsonSchema } from "./agent/advertised-json-schema";

/** Dynamic-tool namespace for a phone that is plugged into this computer. */
export const OPENBOT_ADB_NAMESPACE = "openbot_adb";

const SERIAL = /^[A-Za-z0-9._:-]{1,128}$/u;
const serial = z.string().trim().regex(SERIAL).optional();
const remotePath = z
  .string()
  .trim()
  .min(1)
  .max(1024)
  .refine((value) => value.startsWith("/") && !value.includes("\0") && !/[\r\n]/u.test(value));
const localPath = z.string().trim().min(1).max(4096);

const shellTimeout = z.number().int().min(1_000).max(120_000).optional();
const transferTimeout = z.number().int().min(1_000).max(300_000).optional();

function adbTool<const Name extends string, Schema extends z.ZodType>(definition: {
  name: Name;
  description: string;
  schema: Schema;
}) {
  return definition;
}

export const adbDevicesSchema = z.strictObject({});
export const adbShellSchema = z.strictObject({
  serial,
  args: z.array(z.string().min(1).max(2_000)).min(1).max(40),
  timeoutMs: shellTimeout,
});
export const adbInstallSchema = z.strictObject({
  serial,
  path: localPath,
  timeoutMs: transferTimeout,
});
export const adbPushSchema = z.strictObject({
  serial,
  path: localPath,
  remotePath,
  timeoutMs: transferTimeout,
});
export const adbPullSchema = z.strictObject({
  serial,
  remotePath,
  path: localPath,
  timeoutMs: transferTimeout,
});
export const adbScreencapSchema = z.strictObject({
  serial,
  path: localPath.optional(),
});
export const adbLogcatSchema = z.strictObject({
  serial,
  lines: z.number().int().min(1).max(500).optional(),
  filter: z
    .string()
    .trim()
    .min(1)
    .max(200)
    .refine((value) => !/[\r\n\0]/u.test(value))
    .optional(),
});

export const ADB_TOOL_DEFINITIONS = [
  adbTool({
    name: "devices",
    description: "List Android serials. State device means authorized. Call first.",
    schema: adbDevicesSchema,
  }),
  adbTool({
    name: "shell",
    description: "Run args on the phone. Put the program first. Default timeout 30 s.",
    schema: adbShellSchema,
  }),
  adbTool({
    name: "install",
    description: "Install or replace an APK. Default timeout 3 min.",
    schema: adbInstallSchema,
  }),
  adbTool({
    name: "push",
    description: "Copy path to an absolute remotePath. Default timeout 2 min.",
    schema: adbPushSchema,
  }),
  adbTool({
    name: "pull",
    description: "Copy absolute remotePath to an existing local folder. Default timeout 2 min.",
    schema: adbPullSchema,
  }),
  adbTool({
    name: "screencap",
    description: "Save a PNG. Return its path. Default adb-screen.png.",
    schema: adbScreencapSchema,
  }),
  adbTool({
    name: "logcat",
    description: "Read recent log entries. Default 80 lines.",
    schema: adbLogcatSchema,
  }),
] as const;

export type AdbToolName = (typeof ADB_TOOL_DEFINITIONS)[number]["name"];

export const ADB_DYNAMIC_TOOLS = [
  {
    type: "namespace" as const,
    name: OPENBOT_ADB_NAMESPACE,
    description: "Control an Android phone that is plugged into this computer, through adb.",
    tools: ADB_TOOL_DEFINITIONS.map((definition) => ({
      type: "function" as const,
      name: definition.name,
      description: definition.description,
      inputSchema: advertisedJsonSchema(definition.schema),
    })),
  },
];
