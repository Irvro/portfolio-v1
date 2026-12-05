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

Piensa en alguien en la fila del aeropuerto, con la maleta en una mano y el celular en la otra, buscando su número de vuelo. Abre el itinerario y se encuentra una página pensada para escritorio, que nadie había tocado en años. Hace zoom, se desplaza, vuelve a hacer zoom. Al final, llama al call center.

Ese era el punto de partida. El itinerario no funcionaba en mobile, y el problema no era de una sola marca o un solo canal: afectaba a clientes, agentes de viaje y a todas las marcas del grupo. Para el negocio, eso se traducía en llamadas que preguntaban por información que ya estaba ahí. Solo que nadie la encontraba.

Antes de abrir Figma, fui con quienes escuchan esas llamadas todos los días: el equipo de servicio al cliente. Les pregunté qué confundía más a la gente, qué dato, si no quedaba claro, terminaba costando dinero, y en qué punto se atoraban los usuarios. Sus respuestas definieron qué arreglar primero.

De ahí salió la idea que ordenó todo el proyecto: el contexto define la jerarquía. En el aeropuerto necesitas aerolínea, horario y número de vuelo, y los necesitas ya. En casa, con calma, quieres revisar políticas de cancelación, servicios incluidos y pagos. Es la misma información, pero importa distinto según el momento. Así que lo urgente quedó al frente y lo demás a un toque de distancia.

Para que nada se sintiera extraño, revisé cómo resuelven esto otros sitios de viaje. La gente pasa la mayor parte de su tiempo en otros sitios, no en el tuyo (Ley de Jakob), así que seguir los patrones que ya conoce reduce la curva de aprendizaje. Con el detalle de los vuelos hubo un reto extra: es mucha información, viene de las aerolíneas y no la podemos editar ni recortar. La solución fue el revelado progresivo: lo esencial visible y el resto disponible cuando lo buscas.

En el camino surgió un cambio que iba más allá del diseño. Antes, cada servicio se reservaba por separado. Junto con servicio al cliente y los agentes, acordamos juntar todos los servicios de un cliente en una sola reservación. Eso obligó al itinerario a crecer: hotel, vuelo, traslados y actividades en la misma pantalla, cada uno con su propio estado (pagado, pendiente, cancelado).

La accesibilidad no quedó para el final. Nuestro Head of UX reclutó usuarios con discapacidad visual y los observamos navegar con teclado y lector de pantalla. Lo que la vista agrupa sola por cercanía, un lector de pantalla no lo percibe. Por eso agregamos texto que solo leen los lectores de pantalla: el contexto llega sin que el diseño visual cambie.

Y todo tenía que funcionar para varias marcas. Sobre el design system armé una librería de temas que funciona como un switch: el mismo itinerario se viste de PriceTravel, de Tiquetes Baratos o de una agencia white label, sin rehacer el diseño para cada una.

Fue uno de los proyectos más complejos en los que he trabajado: muchos productos, canales y marcas en una sola pantalla. Lo que me llevo es que la mejor pista de qué diseñar no salió de un brief, sino de escuchar a quienes contestan el teléfono.
