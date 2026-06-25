import Terminal from "../ui/Terminal.jsx";
import { FastfetchText } from "../../lib/fastfetchTerminal.jsx";

export default function FastfetchOutput({ salida, ok }) {
  return (
    <Terminal>
      <FastfetchText salida={salida} ok={ok} />
    </Terminal>
  );
}
