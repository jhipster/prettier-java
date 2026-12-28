import path from "node:path";
import { fileURLToPath } from "node:url";
import { testSample, testSampleWithOptions } from "../../test-utils.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

describe("prettier-java", () => {
  testSample(path.resolve(__dirname, "default"));

  testSampleWithOptions({
    testFolder: path.resolve(__dirname, "enabled")
  });
});
