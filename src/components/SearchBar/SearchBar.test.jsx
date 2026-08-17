import {
  fireEvent,
  render,
  screen,
} from "@testing-library/react";

import {
  describe,
  expect,
  it,
  vi,
} from "vitest";

import SearchBar from "./SearchBar";

describe("SearchBar", () => {
  it("appelle onChange", () => {
    const onChange = vi.fn();

    render(
      <SearchBar
        value=""
        onChange={onChange}
      />
    );

    const input =
      screen.getByPlaceholderText(
        "Rechercher..."
      );

    fireEvent.change(input, {
      target: {
        value: "React",
      },
    });

    expect(
      onChange
    ).toHaveBeenCalledWith(
      "React"
    );
  });
});