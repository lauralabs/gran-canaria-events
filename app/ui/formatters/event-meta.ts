export function formatEventPrice(event: {
  priceType: string;
  priceMin: { toString(): string } | null;
  priceMax: { toString(): string } | null;
  priceNotes: string | null;
}): string {
  if (event.priceType === "FREE") {
    return "Gratuita";
  }

  if (
    event.priceMin &&
    event.priceMax &&
    event.priceMin.toString() !== event.priceMax.toString()
  ) {
    return `Entre ${event.priceMin.toString()} € y ${event.priceMax.toString()} €`;
  }

  if (event.priceMin) {
    return `${event.priceMin.toString()} €`;
  }

  if (event.priceNotes) {
    return event.priceNotes;
  }

  return "Consultar en la web oficial";
}

export function formatRegistrationStatus(status: string): string {
  switch (status) {
    case "OPEN":
      return "Inscripción abierta";
    case "UPCOMING":
      return "Inscripción próximamente";
    case "CLOSED":
      return "Inscripción cerrada";
    case "FULL":
      return "Plazas agotadas";
    case "NOT_REQUIRED":
      return "Entrada libre (sin inscripción)";
    default:
      return "Consultar condiciones en la web oficial";
  }
}
