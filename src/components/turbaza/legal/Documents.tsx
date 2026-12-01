import Doc0 from "./privacy";
import Doc1 from "./cookies";
import Doc2 from "./soglasie";
import Doc3 from "./soglasie-rasprostranenie";
import type { LegalDocuments } from "./LegalDialog";
export function turbazaLegalDocuments(): LegalDocuments {
  return {
    "/privacy": {title: "Политика обработки персональных данных", content: <Doc0 />},
    "/cookies": {title: "Файлы cookie и аналитика", content: <Doc1 />},
    "/soglasie": {title: "Согласие на обработку персональных данных", content: <Doc2 />},
    "/soglasie-rasprostranenie": {title: "Согласие на распространение персональных данных", content: <Doc3 />},
  };
}
