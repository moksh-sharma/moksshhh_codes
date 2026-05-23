import dynamic from "next/dynamic";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

export default function CharacterModel() {
  return <Scene />;
}
