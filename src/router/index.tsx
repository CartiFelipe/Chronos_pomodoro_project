import { BrowserRouter, Routes, Route } from "react-router";
import { MainTemplate } from "../templates/MainTemplate";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainTemplate />}>
          <Route
            index
            element={
              <div>
                <h1>Home</h1>
              </div>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
