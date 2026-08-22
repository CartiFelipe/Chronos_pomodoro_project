import { BrowserRouter, Routes, Route } from "react-router";
import { MainTemplate } from "../templates/MainTemplate";
import { Home } from "../pages/Home";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainTemplate />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
