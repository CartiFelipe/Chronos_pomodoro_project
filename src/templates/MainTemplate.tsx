import { Logo } from "../components/Logo";
import { Footer } from "../components/Footer";
import Container from "../components/Container";
import { Menu } from "../components/Menu";
import { Outlet } from "react-router";

export function MainTemplate() {
  return (
    <>
      <Container>
        <Logo />
        <Menu />
      </Container>

      {<Outlet />}

      <Container>
        <Footer />
      </Container>
    </>
  );
}
