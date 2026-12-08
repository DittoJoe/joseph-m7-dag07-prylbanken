import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.tsx";
import { prylar } from "./data/prylar.ts";
import { mockaFetchOk, mockaFetchFel, mockaFetchHang } from "./test/hjalp.ts";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("App: hämtning", () => {
  it("visar Laddar prylar… medan datan hämtas", () => {
    mockaFetchHang();
    render(<App />);
    expect(screen.getByRole("status")).toHaveTextContent("Laddar prylar…");
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
  });
  it("visar prylarna när hämtningen är klar", async () => {
    mockaFetchOk(prylar);
    render(<App />);
    expect(await screen.findAllByRole("article")).toHaveLength(prylar.length);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
  it("hämtar från /prylar.json", async () => {
    const fetchMock = mockaFetchOk(prylar);
    render(<App />);
    await screen.findAllByRole("article");
    expect(fetchMock).toHaveBeenCalledWith("/prylar.json", expect.anything());
  });
  it("visar ett felmeddelande när hämtningen misslyckas", async () => {
    mockaFetchFel(500);
    render(<App />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Kunde inte hämta prylar (500)");
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
  });
  it("försöker igen när man klickar på Försök igen", async () => {
    const user = userEvent.setup();
    mockaFetchFel(500);
    render(<App />);
    await screen.findByRole("alert");
    const nyFetch = mockaFetchOk(prylar);
    await user.click(screen.getByRole("button", { name: "Försök igen" }));
    expect(await screen.findAllByRole("article")).toHaveLength(prylar.length);
    expect(nyFetch).toHaveBeenCalled();
  });
});

describe("App: efter hämtning", () => {
  it("har header, main och footer", async () => {
    mockaFetchOk(prylar);
    render(<App />);
    await screen.findAllByRole("article");
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
  it("visar antalet prylar", async () => {
    mockaFetchOk(prylar);
    render(<App />);
    expect(await screen.findByText(`Visar ${prylar.length} av ${prylar.length} prylar`)).toBeInTheDocument();
  });
  it("filtrerar fortfarande med sökfältet", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    render(<App />);
    await user.type(await screen.findByLabelText("Sök"), "tält");
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });
  it("räknar favoriter i headern", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    render(<App />);
    await user.click(await screen.findByRole("button", { name: "Favorit: Borrmaskin" }));
    expect(screen.getByText("Favoriter: 1")).toBeInTheDocument();
  });
  it("visar Inga prylar matchar dina filter. när inget matchar", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    render(<App />);
    await user.type(await screen.findByLabelText("Sök"), "xyz");
    expect(screen.getByText("Inga prylar matchar dina filter.")).toBeInTheDocument();
  });
});

describe("App: Mina lån", () => {
  it("visar att listan är tom från början", async () => {
    mockaFetchOk(prylar);
    render(<App />);
    await screen.findAllByRole("article");
    expect(screen.getByText("Du har inte lånat något än.")).toBeInTheDocument();
  });
  it("lägger en pryl i Mina lån när man trycker Låna", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    render(<App />);
    await user.click((await screen.findAllByRole("button", { name: "Låna" }))[0]);
    expect(screen.getByText("Totalt: 40 kr")).toBeInTheDocument();
    expect(screen.queryByText("Du har inte lånat något än.")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "I din lista" })).toBeDisabled();
  });
  it("räknar om summan när man ändrar antal dagar", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    render(<App />);
    await user.click((await screen.findAllByRole("button", { name: "Låna" }))[0]);
    await user.click(screen.getByRole("button", { name: "Fler dagar: Borrmaskin" }));
    await user.click(screen.getByRole("button", { name: "Fler dagar: Borrmaskin" }));
    expect(screen.getByText("3 dagar")).toBeInTheDocument();
    expect(screen.getByText("Totalt: 120 kr")).toBeInTheDocument();
  });
  it("tar bort ett lån", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    render(<App />);
    await user.click((await screen.findAllByRole("button", { name: "Låna" }))[0]);
    await user.click(screen.getByRole("button", { name: "Ta bort: Borrmaskin" }));
    expect(screen.getByText("Du har inte lånat något än.")).toBeInTheDocument();
  });
  it("tömmer listan med Töm listan", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    render(<App />);
    const knappar = await screen.findAllByRole("button", { name: "Låna" });
    await user.click(knappar[0]);
    await user.click(screen.getAllByRole("button", { name: "Låna" })[0]);
    await user.click(screen.getByRole("button", { name: "Töm listan" }));
    expect(screen.getByText("Du har inte lånat något än.")).toBeInTheDocument();
  });
});

describe("App: sparas i webbläsaren", () => {
  it("behåller favoriter efter omladdning (ny rendering)", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    const forsta = render(<App />);
    await user.click(await screen.findByRole("button", { name: "Favorit: Stege" }));
    forsta.unmount();
    mockaFetchOk(prylar);
    render(<App />);
    expect(await screen.findByRole("button", { name: "Favorit: Stege" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Favoriter: 1")).toBeInTheDocument();
  });
  it("behåller Mina lån efter omladdning", async () => {
    const user = userEvent.setup();
    mockaFetchOk(prylar);
    const forsta = render(<App />);
    await user.click((await screen.findAllByRole("button", { name: "Låna" }))[0]);
    forsta.unmount();
    mockaFetchOk(prylar);
    render(<App />);
    await screen.findAllByRole("article");
    expect(screen.getByText("Totalt: 40 kr")).toBeInTheDocument();
  });
});
