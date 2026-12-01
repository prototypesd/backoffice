import { Suspense } from "react";
import AsesorExpediente from "./AsesorExpediente";

async function Content({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <AsesorExpediente key={id} id={id} />;
}

export default function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Cargando expediente...</p>}>
      <Content params={params} />
    </Suspense>
  );
}
