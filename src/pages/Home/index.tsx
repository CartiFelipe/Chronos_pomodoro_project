import Container from "../../components/Container/index.tsx";
import { CountDown } from "../../components/Countdown";

import { MainForm } from "../../components/MainForm";

export function Home() {
  return (
    <>
      <Container>
        <CountDown />
      </Container>

      <Container>
        <MainForm />
      </Container>
    </>
  );
}
