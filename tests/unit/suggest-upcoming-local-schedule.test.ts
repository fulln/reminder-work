import { describe, expect, it } from "vitest";

import { suggestUpcomingLocalSchedule } from "../../src/domain/reminder/suggest-upcoming-local-schedule";

describe("suggestUpcomingLocalSchedule", () => {
  it("keeps today's preferred time when it is still upcoming", () => {
    const suggestion = suggestUpcomingLocalSchedule(
      new Date("2026-12-24T00:30:00+08:00"),
      "Asia/Shanghai",
      "09:00",
    );

    expect(suggestion).toEqual({
      localDate: "2026-12-24",
      localTime: "09:00",
    });
  });

  it("rolls to tomorrow when today's preferred time has already passed", () => {
    const suggestion = suggestUpcomingLocalSchedule(
      new Date("2026-12-24T13:55:00+08:00"),
      "Asia/Shanghai",
      "09:00",
    );

    expect(suggestion).toEqual({
      localDate: "2026-12-25",
      localTime: "09:00",
    });
  });

  it("returns null for an invalid preferred time", () => {
    expect(
      suggestUpcomingLocalSchedule(
        new Date("2026-12-24T13:55:00+08:00"),
        "Asia/Shanghai",
        "9am",
      ),
    ).toBeNull();
  });
});
