---
title: Itinerario multi-marca
summary: Rediseño del itinerario de viaje para clientes B2C y agentes B2B. La información se jerarquiza según el contexto (en el aeropuerto vs. en casa), se probó con usuarios de lectores de pantalla y funciona para 3 marcas.
role: PriceTravel · UX, UI, Research
intro: "El itinerario es donde el viajero consulta todo después de comprar: vuelos, hotel, traslados, pagos. Lo rediseñé para clientes, agentes y tres marcas, partiendo de lo que el call center escuchaba todos los días. Abajo, las pantallas clave según el momento del viaje."
client: PriceTravel Holding
disciplines: Research, UX, UI, Design system
link: https://mahogany-lasagna-cc7.notion.site/2413c08b892f817ab87ad058726db1ab
order: 1
preview:
  caption: Itinerario · PriceTravel
  tabs:
    - label: Ahora
      states:
        - label: En el aeropuerto
          caption: "Urgencia alta: aerolínea, horario y número de vuelo, arriba y sin buscar."
          device: mobile
        - label: En casa
          caption: "Planeación: servicios, políticas de cancelación y detalles de pago, a un toque."
          device: mobile
        - label: Varios servicios
          caption: Hotel, vuelo, traslados y actividades conviven en una sola reservación.
          device: mobile
        - label: Pago pendiente
          caption: Cada servicio muestra su propio estado; los que requieren acción resaltan.
          device: mobile
        - label: Detalle de vuelo
          caption: Revelado progresivo. Lo esencial visible, el resto a un clic.
          device: desktop
    - label: Antes
      states:
        - label: Solo escritorio
          caption: El itinerario original solo existía en desktop. El HTML no se había tocado en años.
          device: desktop
        - label: Scroll infinito
          caption: Con varios servicios, el itinerario se volvía un scroll sin fin.
          device: mobile
    - label: Marcas
      states:
        - label: PriceTravel
          device: mobile
        - label: Tiquetes Baratos
          device: mobile
        - label: White label
          caption: Una librería de temas funciona como switch entre marcas.
          device: mobile
related:
  - label: Caso completo en Notion
    url: https://mahogany-lasagna-cc7.notion.site/2413c08b892f817ab87ad058726db1ab
  - label: Prototipo desktop (Figma)
    url: https://www.figma.com/proto/AFRyuuDSo4wB659d5jl9k4/Itinerario---Modificaciones?node-id=5377-132486&starting-point-node-id=5377%3A132486
  - label: Prototipo mobile (Figma)
    url: https://www.figma.com/proto/AFRyuuDSo4wB659d5jl9k4/Itinerario---Modificaciones?node-id=2265-72253&starting-point-node-id=2265%3A72253
---

El itinerario no funcionaba bien en mobile, y eso afectaba a todas las líneas de negocio (B2C, B2B y B2B2C) y a todas las marcas. El costo era doble: usuarios frustrados y un call center respondiendo preguntas cuya respuesta ya estaba en el itinerario.

Empecé con el equipo de servicio al cliente, que es quien escucha las dudas todos los días. ¿Qué genera más confusión? ¿Qué información, si no está clara, le cuesta dinero al negocio? ¿Dónde se atoran los usuarios?

La respuesta llevó a un principio: el contexto define la jerarquía. En el aeropuerto necesitas aerolínea, horario y número de vuelo, ya. En casa tienes tiempo para revisar políticas de cancelación y pagos. El diseño pone lo urgente al frente y lo demás a un nivel de profundidad.

Hice benchmark de la industria para usar patrones que los usuarios ya conocen (Ley de Jakob), y revelado progresivo para la información de vuelo, que es extensa y viene de fuentes que no podemos editar.

Con el equipo de servicio al cliente y los agentes acordamos consolidar todos los servicios de un cliente en una sola reservación. El itinerario tenía que soportarlo: varios servicios, cada uno con su propio estado.

La accesibilidad no fue un extra. Probamos con usuarios con discapacidad visual, navegando con teclado y lector de pantalla. Lo que la vista agrupa por proximidad, un lector no lo percibe, así que agregamos contexto solo para lectores de pantalla sin tocar el diseño visual.

Todo vive sobre una librería de temas del design system: el mismo itinerario cambia de identidad para PriceTravel, Tiquetes Baratos y agencias white label.
