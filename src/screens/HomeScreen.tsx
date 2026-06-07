import type {
  ControlPeriod,
  Despesa,
  Entrada,
  Layout,
  ModalType,
  Movimento,
  Screen,
  UserProfile,
  Verba,
} from "../types/finance";

import {
  MovimentosList,
  QuickActions,
  SummaryCards,
  VerbasList,
} from "../components/FinanceCards";

import { ProfileCard } from "../components/ProfileCard";
import { PeriodControlCard } from "../components/PeriodControlCard";

type HomeScreenProps = {
  layout: Layout;
  profile: UserProfile;
  entradas: Entrada[];
  despesas: Despesa[];
  verbas: Verba[];
  movimentos: Movimento[];
  controlPeriod: ControlPeriod;
  setControlPeriod: (value: ControlPeriod) => void;
  setActiveTab: (tab: Screen) => void;
  openModal: (modal: ModalType) => void;
  onAction: (message: string) => void;
};

export function HomeScreen({
  layout,
  profile,
  entradas,
  despesas,
  verbas,
  movimentos,
  controlPeriod,
  setControlPeriod,
  setActiveTab,
  openModal,
  onAction,
}: HomeScreenProps) {
  function handleControlPeriodChange(value: ControlPeriod) {
    setControlPeriod(value);

    const label = {
      mensal: "mensal",
      trimestral: "trimestral",
      anual: "anual",
    }[value];

    onAction(`Período de controlo alterado para: ${label}.`);
  }

  if (layout === "compacto") {
    return (
      <div className="pb-28">
        <ProfileCard profile={profile} openModal={openModal} />

        <SummaryCards
          entradas={entradas}
          despesas={despesas}
          verbas={verbas}
          variant="compacto"
        />

        <div className="mx-5 mt-5">
          <PeriodControlCard
            value={controlPeriod}
            onChange={handleControlPeriodChange}
          />
        </div>

        <QuickActions setActiveTab={setActiveTab} openModal={openModal} />

        <VerbasList
          verbas={verbas}
          compact
          onAction={onAction}
        />

        <MovimentosList
          movimentos={movimentos}
          onAction={onAction}
        />
      </div>
    );
  }

  return (
    <div className="pb-28">
      <ProfileCard profile={profile} openModal={openModal} />

      <SummaryCards
        entradas={entradas}
        despesas={despesas}
        verbas={verbas}
      />

      {layout === "executivo" && (
        <div className="mx-5 mt-5">
          <PeriodControlCard
            value={controlPeriod}
            onChange={handleControlPeriodChange}
          />
        </div>
      )}

      <QuickActions setActiveTab={setActiveTab} openModal={openModal} />

      {layout === "cartoes" && (
        <>
          <div className="mx-5 mt-5">
            <PeriodControlCard
              value={controlPeriod}
              onChange={handleControlPeriodChange}
            />
          </div>

          <VerbasList
            verbas={verbas}
            onAction={onAction}
          />
        </>
      )}

      <MovimentosList
        movimentos={movimentos}
        onAction={onAction}
      />
    </div>
  );
}