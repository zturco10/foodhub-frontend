import { Link } from 'react-router-dom';
import {
  FiShoppingBag,
  FiCoffee,
  FiBookOpen,
  FiStar,
  FiTrendingUp,
  FiClock,
  FiUsers,
} from 'react-icons/fi';

import Button from '../components/Button';
import Card from '../components/Card';
import { BentoGrid, BentoGridItem } from '../components/ui/bento-grid';

const heroHighlights = [
  { label: 'Kioskos activos', value: '12', detail: 'en todo el campus' },
  { label: 'Pedidos diarios', value: '480+', detail: 'gestionados en FoodHub' },
  { label: 'Platos reseñados', value: '160+', detail: 'opiniones verificadas' },
];

const spotlightItems = [
  {
    title: 'Menús diarios inteligentes',
    description: 'Conoce qué kiosko servirá tu plato favorito y planifica tu semana.',
    className: 'md:col-span-2',
    header: (
      <div className="h-full rounded-2xl bg-gradient-to-br from-orange-500 via-amber-400 to-rose-400 p-6 text-white shadow-lg shadow-orange-600/30">
        <p className="text-xs uppercase tracking-[0.5em] text-white/80">Planificación FoodHub</p>
        <p className="mt-4 text-2xl font-semibold leading-tight drop-shadow-md">
          Recibe alertas automáticas sobre nuevos combos y disponibilidad limitada.
        </p>
      </div>
    ),
    icon: <FiTrendingUp className="text-2xl text-orange-500" />,
  },
  {
    title: 'Opiniones confiables',
    description: 'Los estudiantes califican sabor, precio y fila promedio con el nuevo flujo de reseñas.',
    icon: <FiUsers className="text-2xl text-primary" />,
  },
  {
    title: 'Pagos express',
    description: 'Guarda tus pedidos frecuentes y paga con un toque desde tu móvil.',
    icon: <FiClock className="text-2xl text-green-500" />,
  },
  {
    title: 'Sugerencias inteligentes',
    description: 'Algoritmos de Shadcn + Aceternity UI para anticipar tus antojos',
    className: 'md:col-span-2',
    header: (
      <div className="h-full rounded-xl border border-primary/20 bg-primary/10 p-4 text-primary">
        <p className="text-sm font-semibold uppercase tracking-wide">Recomendado hoy</p>
        <p className="text-2xl font-black">Arepa veggie + café frío</p>
      </div>
    ),
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-base-200">
      <section className="relative overflow-hidden rounded-b-[3rem] border-b border-orange-200/30 bg-gradient-to-tr from-[#fb9157] via-[#ff6b77] to-[#f75c96] text-white shadow-lg">
        <div className="absolute left-1/2 top-10 h-40 w-40 -translate-x-1/2 rounded-full bg-white/15 blur-3xl" />
        <div className="absolute bottom-0 right-10 h-48 w-48 rounded-full bg-orange-400/40 blur-[110px]" />
        <div className="container relative mx-auto flex flex-col gap-12 px-6 py-16 lg:flex-row lg:items-center lg:py-24">
          <div className="flex-1 space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-sm font-semibold text-white backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-lime-300" />
              Ecosistema FoodHub
            </div>
            <h1 className="text-4xl font-black leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl">
              Come bien en el campus con una experiencia moderna y clara
            </h1>
            <p className="max-w-2xl text-lg text-white/95 drop-shadow-sm">
              La nueva interfaz combina DaisyUI, Shadcn/UI y Aceternity UI para mostrar menús,
              kioskos y reseñas con componentes consistentes y agradables.
            </p>
            <div className="flex flex-col gap-3 text-center sm:flex-row sm:text-left">
              <Link
                to="/productos"
                className="btn btn-secondary btn-wide border border-white/40 bg-white/20 text-base text-white hover:bg-white/30"
              >
                Explorar productos
              </Link>
              <Button
                variant="secondary"
                className="btn-wide border border-white/50 bg-white/15 text-white hover:bg-white/25"
                onClick={() => window.scrollTo({ top: 700, behavior: 'smooth' })}
              >
                Ver experiencias
              </Button>
            </div>
            <div className="grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
              {heroHighlights.map(item => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/50 bg-white/95 p-4 text-neutral-900 shadow-md shadow-orange-300/30"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary/70">
                    {item.label}
                  </p>
                  <p className="text-3xl font-black text-primary">{item.value}</p>
                  <p className="text-xs text-neutral-500">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1">
            <div className="mockup-phone border-white/30 shadow-2xl shadow-primary/40">
              <div className="camera" />
              <div className="display bg-gradient-to-br from-white via-orange-50 to-pink-50">
                <div className="artboard artboard-demo phone-1 bg-base-100/90 text-base-content">
                  <p className="text-xs uppercase tracking-[0.3em] text-primary">Próximo pedido</p>
                  <p className="text-3xl font-black text-neutral-900">Wrap Mediterráneo</p>
                  <p className="mt-2 text-sm text-base-content/70">Listo para retiro en 12 min</p>
                  <div className="mt-6 rounded-2xl border border-base-200 bg-white/90 p-4 text-sm text-neutral-800">
                    <p className="font-semibold text-base-content/80">Resumen rápido</p>
                    <p className="text-base font-semibold text-primary">Fila estimada · 4 min</p>
                    <div className="mt-3 flex items-center gap-2 text-xs text-success">
                      <span className="badge badge-success badge-sm text-white">Recomendado</span>
                      +28 reseñas positivas esta semana
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <FiShoppingBag className="text-3xl text-primary" />,
              title: 'Productos',
              description: 'Descubre una amplia variedad de productos',
              href: '/productos',
            },
            {
              icon: <FiCoffee className="text-3xl text-primary" />,
              title: 'Kioskos',
              description: 'Encuentra todos los kioskos del campus',
              href: '/kioskos',
            },
            {
              icon: <FiBookOpen className="text-3xl text-primary" />,
              title: 'Menús',
              description: 'Consulta menús organizados por día',
              href: '/menus',
            },
            {
              icon: <FiStar className="text-3xl text-primary" />,
              title: 'Reseñas',
              description: 'Lee opiniones reales de otros estudiantes',
              href: '/resenas',
            },
          ].map(feature => (
            <Card
              key={feature.title}
              className="card border border-base-200 bg-base-100 text-center shadow-lg transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="mb-4 text-base-content/70">{feature.description}</p>
              <Link to={feature.href} className="btn btn-link text-primary no-underline">
                Ver {feature.title.toLowerCase()} →
              </Link>
            </Card>
          ))}
        </div>

        <div className="mt-16 space-y-6 rounded-3xl border border-base-300 bg-gradient-to-b from-white to-base-100 p-8 shadow-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-primary">Experiencias</p>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="text-3xl font-black text-base-content">
              Componentes de Aceternity UI integrados en FoodHub
            </h2>
            <p className="max-w-xl text-sm text-base-content/70">
              Las tarjetas Bento permiten destacar procesos esenciales con micro-interacciones y
              layouts responsivos pensados para estudiantes.
            </p>
          </div>
          <BentoGrid className="md:auto-rows-[20rem]">
            {spotlightItems.map(item => (
              <BentoGridItem
                key={item.title?.toString()}
                className={item.className}
                title={item.title}
                description={item.description}
                header={item.header}
                icon={item.icon}
              />
            ))}
          </BentoGrid>
        </div>
      </div>
    </div>
  );
}


