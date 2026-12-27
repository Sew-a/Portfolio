import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Avatar from "./Avatar";

const OLD = "https://example.com/old.png";
const NEW = "https://example.com/new.png";

describe("Avatar", () => {
  it("falls back to the initial when the image is gone, and tries again with a new one", () => {
    const { container, rerender } = render(<Avatar name="ada" src={OLD} />);
    const image = () => container.querySelector("img");
    expect(image()).toHaveAttribute("src", OLD);

    fireEvent.error(image()!);
    expect(image()).toBeNull();
    expect(container).toHaveTextContent("A");

    rerender(<Avatar name="ada" src={NEW} />);
    expect(image()).toHaveAttribute("src", NEW);
  });

  it("shows the initial without an image", () => {
    const { container } = render(<Avatar name="grace" src={null} />);
    expect(container.querySelector("img")).toBeNull();
    expect(container).toHaveTextContent("G");
  });
});
