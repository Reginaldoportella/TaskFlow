import { createTaskSchema, taskQuerySchema } from "@/lib/validations";

describe("Validations extra", () => {
  it("rejects invalid dueDate and accepts ISO string", () => {
    const bad = { title: "T", dueDate: "not-a-date" };
    const ok = { title: "T", dueDate: new Date().toISOString() };

    const resBad = createTaskSchema.safeParse(bad);
    const resOk = createTaskSchema.safeParse(ok);

    expect(resBad.success).toBe(false);
    expect(resOk.success).toBe(true);
  });

  it("coerces query params and enforces limits", () => {
    const data = { page: "2", limit: "10" };
    const result = taskQuerySchema.parse(data as any);

    expect(result.page).toBe(2);
    expect(result.limit).toBe(10);

    // limit > 100 should be rejected by schema
    expect(() =>
      taskQuerySchema.parse({ page: "1", limit: "200" } as any)
    ).toThrow();
  });
});
