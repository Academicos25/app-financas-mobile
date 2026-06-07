import { useEffect, useMemo, useState } from "react";

import {
  layouts,
  initialDespesas,
  initialEntradas,
  initialProfile,
  initialVerbas,
} from "./data/initialData";

import type {
  ControlPeriod,
  Despesa,
  Entrada,
  Layout,
  ModalType,
  Screen,
  ThemeMode,
  UserProfile,
  Verba,
} from "./types/finance";

import { getCurrentMonthKey, getYearKey } from "./utils/date";

import {
  clearStorage,
  readStorage,
  STORAGE_KEYS,
  writeStorage,
} from "./utils/storage";

import { Header } from "./components/Header";
import { FeedbackToast } from "./components/FeedbackToast";
import { BottomNav } from "./components/BottomNav";
import { AppModal } from "./components/AppModal";

import { HomeScreen } from "./screens/HomeScreen";
import { EntradasScreen } from "./screens/EntradasScreen";
import { DespesasScreen } from "./screens/DespesasScreen";
import { VerbasScreen } from "./screens/VerbasScreen";
import { RelatoriosScreen } from "./screens/RelatoriosScreen";

import {
  atualizarEntrada,
  criarEntradas,
  removerEntrada,
} from "./services/entradasService";

import {
  atualizarDespesa,
  calcularTotalDespesas,
  criarDespesas,
  encontrarDespesaPorId,
  removerDespesa,
} from "./services/despesasService";

import {
  adicionarVerba,
  aplicarValorNaVerba,
  reverterValorNaVerba,
} from "./services/verbasService";

import { atualizarPerfil } from "./services/perfilService";

import {
  calcularResumoMensal,
  criarMovimentos,
} from "./services/relatoriosService";

import { ativarNotificacoesFinanceiras } from "./services/notificationsService";

export default function App() {
  const [selectedLayout] = useState<Layout>("executivo");
  const [activeTab, setActiveTab] = useState<Screen>("inicio");

  const [feedback, setFeedback] = useState(
    "Teste: adicione entradas, saídas, verbas ou edite o perfil."
  );

  const [modal, setModal] = useState<ModalType>(null);

  const [theme, setTheme] = useState<ThemeMode>(() =>
    readStorage<ThemeMode>(STORAGE_KEYS.theme, "light")
  );

  const [profile, setProfile] = useState<UserProfile>(() =>
    readStorage<UserProfile>(STORAGE_KEYS.profile, initialProfile)
  );

  const [entradas, setEntradas] = useState<Entrada[]>(() =>
    readStorage<Entrada[]>(STORAGE_KEYS.entradas, initialEntradas)
  );

  const [despesas, setDespesas] = useState<Despesa[]>(() =>
    readStorage<Despesa[]>(STORAGE_KEYS.despesas, initialDespesas)
  );

  const [verbas, setVerbas] = useState<Verba[]>(() =>
    readStorage<Verba[]>(STORAGE_KEYS.verbas, initialVerbas)
  );

  const [controlPeriod, setControlPeriod] =
    useState<ControlPeriod>("mensal");

  const [editingEntrada, setEditingEntrada] =
    useState<Entrada | null>(null);

  const [editingDespesa, setEditingDespesa] =
    useState<Despesa | null>(null);

  const darkMode = theme === "dark";

  useEffect(() => {
    writeStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.profile, profile);
  }, [profile]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.entradas, entradas);
  }, [entradas]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.despesas, despesas);
  }, [despesas]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.verbas, verbas);
  }, [verbas]);

  const selected = useMemo(
    () => layouts.find((item) => item.id === selectedLayout) ?? layouts[0],
    [selectedLayout]
  );

  const movimentos = useMemo(
    () => criarMovimentos(entradas, despesas),
    [entradas, despesas]
  );

  function handleAction(message: string) {
    setFeedback(message);
  }

  function toggleDarkMode() {
    setTheme((current: ThemeMode) => {
      const nextTheme: ThemeMode = current === "dark" ? "light" : "dark";

      setFeedback(
        nextTheme === "dark" ? "Modo escuro ativado." : "Modo claro ativado."
      );

      return nextTheme;
    });
  }

  function openModal(type: ModalType) {
    setEditingEntrada(null);
    setEditingDespesa(null);
    setModal(type);

    if (type === "entrada") {
      setFeedback("Preencha os dados da nova entrada.");
    }

    if (type === "despesa") {
      setFeedback("Preencha os dados da nova saída.");
    }

    if (type === "verba") {
      setFeedback("Crie uma nova verba mensal.");
    }

    if (type === "perfil") {
      setFeedback("Edite os dados do perfil.");
    }
  }

  function closeModal() {
    setModal(null);
    setEditingEntrada(null);
    setEditingDespesa(null);
  }

  function startEditEntrada(entrada: Entrada) {
    setEditingEntrada(entrada);
    setEditingDespesa(null);
    setModal("entrada");
    setFeedback("Edite os dados da entrada.");
  }

  function startEditDespesa(despesa: Despesa) {
    setEditingDespesa(despesa);
    setEditingEntrada(null);
    setModal("despesa");
    setFeedback("Edite os dados da saída.");
  }

  function addEntrada(entrada: Omit<Entrada, "id">) {
    const novasEntradas = criarEntradas(entrada);

    setEntradas((prev) => [...novasEntradas, ...prev]);
    setModal(null);

    setFeedback(
      novasEntradas.length > 1
        ? "Entradas mensais guardadas no período definido."
        : "Entrada guardada no armazenamento local."
    );
  }

  function updateEntrada(entradaAtualizada: Entrada) {
    setEntradas((prev) => atualizarEntrada(prev, entradaAtualizada));
    setEditingEntrada(null);
    setModal(null);
    setFeedback("Entrada atualizada com sucesso.");
  }

  function deleteEntrada(id: number) {
    setEntradas((prev) => removerEntrada(prev, id));
    setFeedback("Entrada removida do armazenamento local.");
  }

  function addDespesa(despesa: Omit<Despesa, "id">) {
    const novasDespesas = criarDespesas(despesa);
    const totalPeriodo = calcularTotalDespesas(novasDespesas);

    setDespesas((prev) => [...novasDespesas, ...prev]);
    setVerbas((prev) => aplicarValorNaVerba(prev, despesa.verba, totalPeriodo));

    setModal(null);

    setFeedback(
      novasDespesas.length > 1
        ? "Saídas mensais guardadas e verba atualizada."
        : "Saída guardada e verba atualizada."
    );
  }

  function updateDespesa(despesaAtualizada: Despesa) {
    if (!editingDespesa) return;

    setDespesas((prev) => atualizarDespesa(prev, despesaAtualizada));

    setVerbas((prev) => {
      const semValorAntigo = reverterValorNaVerba(
        prev,
        editingDespesa.verba,
        editingDespesa.valor
      );

      return aplicarValorNaVerba(
        semValorAntigo,
        despesaAtualizada.verba,
        despesaAtualizada.valor
      );
    });

    setEditingDespesa(null);
    setModal(null);
    setFeedback("Saída atualizada e verba corrigida.");
  }

  function deleteDespesa(id: number) {
    const despesaToDelete = encontrarDespesaPorId(despesas, id);

    if (!despesaToDelete) {
      setFeedback("Saída não encontrada.");
      return;
    }

    setDespesas((prev) => removerDespesa(prev, id));

    setVerbas((prev) =>
      reverterValorNaVerba(
        prev,
        despesaToDelete.verba,
        despesaToDelete.valor
      )
    );

    setFeedback("Saída removida e verba atualizada no armazenamento local.");
  }

  function addVerba(verba: Omit<Verba, "id" | "usado">) {
    setVerbas((prev) => adicionarVerba(prev, verba));
    setModal(null);
    setFeedback("Nova verba criada no armazenamento local.");
  }

  function updateProfile(updatedProfile: UserProfile) {
    setProfile(atualizarPerfil(updatedProfile));
    setModal(null);
    setFeedback("Perfil atualizado no armazenamento local.");
  }

  function resetAppData() {
    clearStorage();

    setTheme("light");
    setProfile(initialProfile);
    setEntradas(initialEntradas);
    setDespesas(initialDespesas);
    setVerbas(initialVerbas);
    setEditingEntrada(null);
    setEditingDespesa(null);
    setModal(null);

    setFeedback("Dados locais apagados e app restaurado.");
  }

  async function handleNotifications() {
    const mesAtual = getCurrentMonthKey();
    const anoAtual = getYearKey();

    const resumoMensal = calcularResumoMensal(
      entradas,
      despesas,
      verbas,
      mesAtual
    );

    const totalAnual = despesas
      .filter((despesa) => getYearKey(despesa.dataISO) === anoAtual)
      .reduce((sum, despesa) => sum + Number(despesa.valor || 0), 0);

    const result = await ativarNotificacoesFinanceiras({
      totalGastosMensais: resumoMensal.totalDespesas,
      totalGastosAnuais: totalAnual,
    });

    setFeedback(result.message);
  }

  function renderScreen() {
    switch (activeTab) {
      case "entradas":
        return (
          <EntradasScreen
            entradas={entradas}
            openModal={openModal}
            onEdit={startEditEntrada}
            onDelete={deleteEntrada}
            onAction={handleAction}
          />
        );

      case "despesas":
        return (
          <DespesasScreen
            despesas={despesas}
            openModal={openModal}
            onEdit={startEditDespesa}
            onDelete={deleteDespesa}
            onAction={handleAction}
          />
        );

      case "verbas":
        return (
          <VerbasScreen
            verbas={verbas}
            openModal={openModal}
            onAction={handleAction}
          />
        );

      case "relatorios":
        return (
          <RelatoriosScreen
            entradas={entradas}
            despesas={despesas}
            verbas={verbas}
            onAction={handleAction}
          />
        );

      case "inicio":
      default:
        return (
          <HomeScreen
            layout={selectedLayout}
            profile={profile}
            entradas={entradas}
            despesas={despesas}
            verbas={verbas}
            movimentos={movimentos}
            controlPeriod={controlPeriod}
            setControlPeriod={setControlPeriod}
            setActiveTab={setActiveTab}
            openModal={openModal}
            onAction={handleAction}
          />
        );
    }
  }

  return (
    <main
      className={`${
        darkMode ? "dark" : ""
      } min-h-screen bg-slate-50 font-sans text-slate-950 transition-colors duration-300 dark:bg-slate-950 dark:text-white`}
    >
      <div className="relative mx-auto min-h-screen w-full max-w-md overflow-hidden bg-slate-50 dark:bg-slate-950">
        <Header
          layoutName={selected.nome}
          profile={profile}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          onAction={handleAction}
          onNotifications={handleNotifications}
          openModal={openModal}
        />

        <div className="h-[calc(100vh-120px)] overflow-y-auto pb-36 scrollbar-hide">
          {renderScreen()}
        </div>

        <FeedbackToast message={feedback} />

        <BottomNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        <AppModal
          modal={modal}
          profile={profile}
          verbas={verbas}
          editingEntrada={editingEntrada}
          editingDespesa={editingDespesa}
          closeModal={closeModal}
          addEntrada={addEntrada}
          updateEntrada={updateEntrada}
          addDespesa={addDespesa}
          updateDespesa={updateDespesa}
          addVerba={addVerba}
          updateProfile={updateProfile}
        />

        <button
          type="button"
          onClick={resetAppData}
          className="hidden"
          aria-label="Restaurar dados do app"
        />
      </div>
    </main>
  );
}