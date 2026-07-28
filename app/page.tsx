import {
  Award,
  BarChart3,
  CircleHelp,
  Eye,
  LayoutDashboard,
  Settings,
  Shield,
  Star,
  Users,
} from "lucide-react";

type Troop = {
  id: number;
  name: string;
  members: number;
  score: string;
  icon: "wolf" | "star" | "shield";
  headerClass: string;
  borderClass: string;
  buttonClass: string;
};

type ScoreRecord = {
  date: string;
  patrol: string;
  member: string;
  activity: string;
  points: number;
};

const troops: Troop[] = [
  {
    id: 1,
    name: "Tropa Sênior Araribóia",
    members: 32,
    score: "8.450",
    icon: "wolf",
    headerClass: "bg-[#1675aa]",
    borderClass: "border-[#1675aa]",
    buttonClass: "bg-[#0b9953] hover:bg-[#087c43]",
  },
  {
    id: 2,
    name: "Tropa Escoteira Tupinambá",
    members: 28,
    score: "7.120",
    icon: "star",
    headerClass: "bg-[#079a51]",
    borderClass: "border-[#079a51]",
    buttonClass: "bg-[#079a51] hover:bg-[#087d44]",
  },
  {
    id: 3,
    name: "Alcateia Lobinho",
    members: 35,
    score: "9.880",
    icon: "shield",
    headerClass: "bg-[#ffc400]",
    borderClass: "border-[#e5b000]",
    buttonClass: "bg-[#079a51] hover:bg-[#087d44]",
  },
];

const scoreRecords: ScoreRecord[] = [
  {
    date: "18/10/2023",
    patrol: "Pantera (Tupinambá)",
    member: "J. Santos",
    activity: "Acampamento Regional",
    points: 50,
  },
  {
    date: "18/10/2023",
    patrol: "Lince (Tupinambá)",
    member: "M. Souza",
    activity: "Nó de Lais",
    points: 20,
  },
  {
    date: "17/10/2023",
    patrol: "Águia (Araribóia)",
    member: "R. Oliveira",
    activity: "Ação Comunitária",
    points: 35,
  },
];

const menuItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    active: true,
  },
  {
    label: "Relatórios",
    icon: BarChart3,
    active: false,
  },
  {
    label: "Configurações",
    icon: Settings,
    active: false,
  },
  {
    label: "Ajuda",
    icon: CircleHelp,
    active: false,
  },
];

function ScoutLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={[
        "grid shrink-0 place-items-center rounded-full border-2 border-[#e2c850]",
        compact ? "size-10" : "size-12",
      ].join(" ")}
      aria-hidden="true"
    >
      <span
        className={[
          "font-serif leading-none text-[#f4d75b]",
          compact ? "text-2xl" : "text-3xl",
        ].join(" ")}
      >
        ⚜
      </span>
    </div>
  );
}

function TroopIcon({ type }: { type: Troop["icon"] }) {
  if (type === "star") {
    return (
      <div className="grid size-10 place-items-center rounded-full border-2 border-white">
        <Star className="size-6 fill-white text-white" />
      </div>
    );
  }

  if (type === "shield") {
    return <Shield className="size-10 fill-black/10 text-black" />;
  }

  return (
    <div className="grid size-10 place-items-center rounded-full bg-white/20">
      <Award className="size-7 text-white" />
    </div>
  );
}

function TroopCard({ troop }: { troop: Troop }) {
  const isYellow = troop.icon === "shield";

  return (
    <article
      className={[
        "overflow-hidden rounded-xl border-2 bg-white shadow-md",
        "transition duration-200 hover:-translate-y-1 hover:shadow-lg",
        troop.borderClass,
      ].join(" ")}
    >
      <div
        className={[
          "flex min-h-20 items-center gap-3 px-4 py-3",
          troop.headerClass,
          isYellow ? "text-black" : "text-white",
        ].join(" ")}
      >
        <TroopIcon type={troop.icon} />

        <h3 className="text-base font-extrabold leading-tight">
          {troop.name}
        </h3>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-center gap-2 text-sm font-medium text-zinc-700">
          <Users className="size-5 text-black" />
          <span>{troop.members} membros</span>
        </div>

        <p className="text-base font-bold text-zinc-950">
          Pontuação:{" "}
          <span className="text-lg font-black">{troop.score}</span>
        </p>

        <button
          type="button"
          className={[
            "flex w-full items-center justify-center gap-2 rounded-md",
            "px-4 py-2 text-sm font-bold text-white shadow-sm",
            "transition focus:outline-none focus:ring-2",
            "focus:ring-green-700 focus:ring-offset-2",
            troop.buttonClass,
          ].join(" ")}
        >
          <Eye className="size-4" />
          Ver detalhes
        </button>
      </div>
    </article>
  );
}

function Sidebar() {
  return (
    <aside className="border-b border-[#d1c79c] bg-[#eee5bf] p-4 lg:w-48 lg:border-b-0 lg:border-r">
      <p className="mb-3 text-xs font-black uppercase tracking-wide text-zinc-900">
        Menu
      </p>

      <nav aria-label="Menu principal">
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1">
          {menuItems.map(({ label, icon: Icon, active }) => (
            <li key={label}>
              <button
                type="button"
                className={[
                  "flex w-full items-center gap-2 rounded-lg px-3 py-2.5",
                  "text-left text-sm font-semibold transition",
                  "focus:outline-none focus:ring-2 focus:ring-green-700",
                  active
                    ? "bg-[#079a51] text-white shadow-sm"
                    : "text-zinc-800 hover:bg-white/60 hover:text-green-800",
                ].join(" ")}
              >
                <Icon className="size-5 shrink-0" />
                <span>{label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

function RecentScoresTable() {
  return (
    <section className="mt-7">
      <h2 className="mb-2 text-lg font-black text-zinc-950">
        Últimas pontuações registradas
      </h2>

      <div className="overflow-hidden rounded-lg border border-[#d7cda2] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead className="bg-[#d8cda0] text-zinc-950">
              <tr>
                <th className="px-3 py-2 font-extrabold">Data</th>
                <th className="px-3 py-2 font-extrabold">Patrulha</th>
                <th className="px-3 py-2 font-extrabold">Membro</th>
                <th className="px-3 py-2 font-extrabold">Atividade</th>
                <th className="px-3 py-2 text-right font-extrabold">
                  Pontos
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-200">
              {scoreRecords.map((record, index) => (
                <tr
                  key={`${record.date}-${record.member}`}
                  className={[
                    "transition hover:bg-green-50",
                    index % 2 === 0 ? "bg-white" : "bg-zinc-50",
                  ].join(" ")}
                >
                  <td className="whitespace-nowrap px-3 py-2">
                    {record.date}
                  </td>
                  <td className="px-3 py-2">{record.patrol}</td>
                  <td className="whitespace-nowrap px-3 py-2">
                    {record.member}
                  </td>
                  <td className="px-3 py-2">{record.activity}</td>
                  <td className="whitespace-nowrap px-3 py-2 text-right font-bold">
                    {record.points} pts
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#ac9365] via-[#eee0b5] to-[#64815f]"> {/* px-3 py-6 sm:px-6 lg:py-10 */}
      <div className="w-full">{/* ${geistSans.variable} ${geistMono.variable} h-full antialiased */}
        {/* <header className="mb-4 rounded-2xl bg-[#195d31] px-5 py-4 text-center shadow-lg">
          <h1 className="text-2xl font-black uppercase tracking-wide text-white sm:text-3xl">
            Sistema de Pontuação Escoteiro
          </h1>
        </header> */}
        <div className="">
          <header className="flex flex-col gap-4 bg-[#165b2d] px-4 py-3 text-white sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <ScoutLogo compact />
              <div>
                <p className="text-base font-black uppercase sm:text-lg">
                  GE 3 - Nitish Laharry
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:text-right">
              <div>
                <p className="text-sm font-bold">Olá, Chefe Roberto!</p>
                <p className="text-xs text-white/75">Chefe da tropa</p>
              </div>

              <div
                className="grid size-11 place-items-center rounded-full border-2 border-white bg-[#e8d6a3] text-sm font-black text-green-950"
                aria-label="Avatar de Roberto"
              >
                RB
              </div>
            </div>
          </header>

          <div className="flex flex-col lg:flex-row">
            <Sidebar />

            <div className="min-w-0 flex-1 bg-[#f5eed1] p-4 sm:p-6">
              <div className="flex flex-col gap-2 border-b border-[#d9cfaa] pb-4 md:flex-row md:items-center md:justify-between">
                <h2 className="text-lg font-black uppercase text-zinc-950">
                  Meu grupo: GE 3 - Nitish Laharry
                </h2>

                <p className="text-xs text-zinc-700 sm:text-sm">
                  <strong className="text-zinc-950">Data: </strong>
                  {new Date().toLocaleDateString("pt-BR", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                  })}
                </p>
              </div>

              <section className="mt-5">
                <h2 className="mb-3 text-lg font-black uppercase text-zinc-950">
                  Tropas do grupo
                </h2>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {troops.map((troop) => (
                    <TroopCard key={troop.id} troop={troop} />
                  ))}
                </div>
              </section>

              <RecentScoresTable />

              <footer className="mt-6 flex items-center justify-center gap-2 border-t border-[#d9cfaa] pt-4 text-green-800">
                <span className="text-2xl leading-none" aria-hidden="true">
                  ⚜️
                </span>

                <div className="text-center text-[12px] font-bold leading-tight">
                  <p>Escotismo do Brasil</p>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}