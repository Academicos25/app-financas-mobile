import { useEffect, useState, type FormEvent } from "react";
import { AlertTriangle, ImagePlus, Trash2, X } from "lucide-react";

import type {
  Despesa,
  Entrada,
  ModalType,
  PeriodType,
  UserProfile,
  Verba,
} from "../types/finance";

import { formatDateLabel, getCurrentDateISO } from "../utils/date";
import { escolherFotoPerfil } from "../services/photoService";
import { ProfileAvatar } from "./ProfileAvatar";
import { SelectInput, TextInput } from "./FormControls";

import {
  validateDespesa,
  validateEntrada,
  validatePerfil,
  validateVerba,
} from "../utils/validation";

type AppModalProps = {
  modal: ModalType;
  profile: UserProfile;
  verbas: Verba[];
  editingEntrada: Entrada | null;
  editingDespesa: Despesa | null;
  closeModal: () => void;
  addEntrada: (entrada: Omit<Entrada, "id">) => void;
  updateEntrada: (entrada: Entrada) => void;
  addDespesa: (despesa: Omit<Despesa, "id">) => void;
  updateDespesa: (despesa: Despesa) => void;
  addVerba: (verba: Omit<Verba, "id" | "usado">) => void;
  updateProfile: (profile: UserProfile) => void;
};

const entradaCategorias = ["Salário", "Projeto", "Serviço", "Venda", "Extra"];

const despesaCategorias = [
  "Casa",
  "Alimentação",
  "Transporte",
  "Energia",
  "Água",
  "Educação",
  "Saúde",
  "Projeto",
  "Poupança",
  "Outros",
];

function getInitialDate() {
  return getCurrentDateISO();
}

export function AppModal({
  modal,
  profile,
  verbas,
  editingEntrada,
  editingDespesa,
  closeModal,
  addEntrada,
  updateEntrada,
  addDespesa,
  updateDespesa,
  addVerba,
  updateProfile,
}: AppModalProps) {
  const [errors, setErrors] = useState<string[]>([]);

  const [origem, setOrigem] = useState("");
  const [categoriaEntrada, setCategoriaEntrada] = useState("Serviço");
  const [valorEntrada, setValorEntrada] = useState("");

  const [tituloDespesa, setTituloDespesa] = useState("");
  const [categoriaDespesa, setCategoriaDespesa] = useState("Alimentação");
  const [valorDespesa, setValorDespesa] = useState("");
  const [verbaDespesa, setVerbaDespesa] = useState(verbas[0]?.nome ?? "");

  const [nomeVerba, setNomeVerba] = useState("");
  const [valorVerba, setValorVerba] = useState("");

  const [nomePerfil, setNomePerfil] = useState(profile.nome);
  const [emailPerfil, setEmailPerfil] = useState(profile.email);
  const [cargoPerfil, setCargoPerfil] = useState(profile.cargo);
  const [fotoPerfil, setFotoPerfil] = useState(profile.foto);
  const [isSelectingPhoto, setIsSelectingPhoto] = useState(false);

  const [tipoPeriodo, setTipoPeriodo] = useState<PeriodType>("unico");
  const [dataUnicaISO, setDataUnicaISO] = useState(getInitialDate());
  const [dataInicioISO, setDataInicioISO] = useState(getInitialDate());
  const [dataFimISO, setDataFimISO] = useState(getInitialDate());

  const isEditingEntrada = modal === "entrada" && Boolean(editingEntrada);
  const isEditingDespesa = modal === "despesa" && Boolean(editingDespesa);

  useEffect(() => {
    if (!modal) return;

    setErrors([]);

    if (modal === "entrada") {
      if (editingEntrada) {
        setOrigem(editingEntrada.origem);
        setCategoriaEntrada(editingEntrada.categoria);
        setValorEntrada(String(editingEntrada.valor));
        setTipoPeriodo(editingEntrada.tipoPeriodo ?? "unico");
        setDataUnicaISO(editingEntrada.dataISO ?? getInitialDate());
        setDataInicioISO(
          editingEntrada.dataInicioISO ??
            editingEntrada.dataISO ??
            getInitialDate()
        );
        setDataFimISO(
          editingEntrada.dataFimISO ??
            editingEntrada.dataISO ??
            getInitialDate()
        );
      } else {
        resetEntradaFields();
      }
    }

    if (modal === "despesa") {
      if (editingDespesa) {
        setTituloDespesa(editingDespesa.titulo);
        setCategoriaDespesa(editingDespesa.categoria);
        setValorDespesa(String(editingDespesa.valor));
        setVerbaDespesa(editingDespesa.verba);
        setTipoPeriodo(editingDespesa.tipoPeriodo ?? "unico");
        setDataUnicaISO(editingDespesa.dataISO ?? getInitialDate());
        setDataInicioISO(
          editingDespesa.dataInicioISO ??
            editingDespesa.dataISO ??
            getInitialDate()
        );
        setDataFimISO(
          editingDespesa.dataFimISO ??
            editingDespesa.dataISO ??
            getInitialDate()
        );
      } else {
        resetDespesaFields();
      }
    }

    if (modal === "verba") {
      resetVerbaFields();
    }

    if (modal === "perfil") {
      setNomePerfil(profile.nome);
      setEmailPerfil(profile.email);
      setCargoPerfil(profile.cargo);
      setFotoPerfil(profile.foto);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modal, editingEntrada, editingDespesa, profile, verbas]);

  if (!modal) {
    return null;
  }

  const modalTitle = {
    entrada: isEditingEntrada ? "Editar entrada" : "Nova entrada",
    despesa: isEditingDespesa ? "Editar saída/despesa" : "Nova saída/despesa",
    verba: "Criar verba",
    perfil: "Editar perfil",
  }[modal];

  function resetPeriodFields() {
    const today = getInitialDate();
    setTipoPeriodo("unico");
    setDataUnicaISO(today);
    setDataInicioISO(today);
    setDataFimISO(today);
  }

  function resetEntradaFields() {
    setOrigem("");
    setCategoriaEntrada("Serviço");
    setValorEntrada("");
    resetPeriodFields();
  }

  function resetDespesaFields() {
    setTituloDespesa("");
    setCategoriaDespesa("Alimentação");
    setValorDespesa("");
    setVerbaDespesa(verbas[0]?.nome ?? "");
    resetPeriodFields();
  }

  function resetVerbaFields() {
    setNomeVerba("");
    setValorVerba("");
  }

  function validatePeriodFields() {
    const periodErrors: string[] = [];

    if (tipoPeriodo === "unico" && !dataUnicaISO) {
      periodErrors.push("Informe a data.");
    }

    if (tipoPeriodo === "mensal") {
      if (!dataInicioISO) {
        periodErrors.push("Informe a data de início.");
      }

      if (!dataFimISO) {
        periodErrors.push("Informe a data de fim.");
      }

      if (dataInicioISO && dataFimISO && dataInicioISO > dataFimISO) {
        periodErrors.push("A data de início não pode ser posterior à data de fim.");
      }
    }

    return periodErrors;
  }

  async function handleChooseProfilePhoto() {
    setIsSelectingPhoto(true);

    const selectedPhoto = await escolherFotoPerfil();

    if (selectedPhoto) {
      setFotoPerfil(selectedPhoto);
      setErrors([]);
    }

    setIsSelectingPhoto(false);
  }

  function handleCloseModal() {
    setErrors([]);
    closeModal();
  }

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (modal === "entrada") {
      const validation = validateEntrada({
        origem,
        categoria: categoriaEntrada,
        valor: valorEntrada,
      });

      const periodErrors = validatePeriodFields();

      if (!validation.valid || periodErrors.length > 0) {
        setErrors([...validation.errors, ...periodErrors]);
        return;
      }

      if (editingEntrada) {
        updateEntrada({
          ...editingEntrada,
          origem: origem.trim(),
          categoria: categoriaEntrada.trim(),
          valor: Number(valorEntrada),
          dataISO: dataUnicaISO,
          data: formatDateLabel(dataUnicaISO),
          tipoPeriodo: "unico",
          dataInicioISO: undefined,
          dataFimISO: undefined,
        });

        setErrors([]);
        return;
      }

      addEntrada({
        origem: origem.trim(),
        categoria: categoriaEntrada.trim(),
        valor: Number(valorEntrada),
        data: "",
        dataISO: tipoPeriodo === "unico" ? dataUnicaISO : dataInicioISO,
        tipoPeriodo,
        dataInicioISO: tipoPeriodo === "mensal" ? dataInicioISO : undefined,
        dataFimISO: tipoPeriodo === "mensal" ? dataFimISO : undefined,
      });

      resetEntradaFields();
      setErrors([]);
      return;
    }

    if (modal === "despesa") {
      const validation = validateDespesa({
        titulo: tituloDespesa,
        categoria: categoriaDespesa,
        verba: verbaDespesa,
        valor: valorDespesa,
      });

      const periodErrors = validatePeriodFields();

      if (!validation.valid || periodErrors.length > 0) {
        setErrors([...validation.errors, ...periodErrors]);
        return;
      }

      if (editingDespesa) {
        updateDespesa({
          ...editingDespesa,
          titulo: tituloDespesa.trim(),
          categoria: categoriaDespesa.trim(),
          valor: Number(valorDespesa),
          verba: verbaDespesa.trim(),
          dataISO: dataUnicaISO,
          data: formatDateLabel(dataUnicaISO),
          tipoPeriodo: "unico",
          dataInicioISO: undefined,
          dataFimISO: undefined,
        });

        setErrors([]);
        return;
      }

      addDespesa({
        titulo: tituloDespesa.trim(),
        categoria: categoriaDespesa.trim(),
        valor: Number(valorDespesa),
        data: "",
        verba: verbaDespesa.trim(),
        dataISO: tipoPeriodo === "unico" ? dataUnicaISO : dataInicioISO,
        tipoPeriodo,
        dataInicioISO: tipoPeriodo === "mensal" ? dataInicioISO : undefined,
        dataFimISO: tipoPeriodo === "mensal" ? dataFimISO : undefined,
      });

      resetDespesaFields();
      setErrors([]);
      return;
    }

    if (modal === "verba") {
      const validation = validateVerba({
        nome: nomeVerba,
        valor: valorVerba,
        nomesExistentes: verbas.map((verba) => verba.nome),
      });

      if (!validation.valid) {
        setErrors(validation.errors);
        return;
      }

      addVerba({
        nome: nomeVerba.trim(),
        total: Number(valorVerba),
      });

      resetVerbaFields();
      setErrors([]);
      return;
    }

    if (modal === "perfil") {
      const validation = validatePerfil({
        nome: nomePerfil,
        email: emailPerfil,
        cargo: cargoPerfil,
        foto: fotoPerfil,
      });

      if (!validation.valid) {
        setErrors(validation.errors);
        return;
      }

      updateProfile({
        nome: nomePerfil.trim(),
        email: emailPerfil.trim(),
        cargo: cargoPerfil.trim(),
        foto: fotoPerfil.trim(),
      });

      setErrors([]);
    }
  }

  return (
    <div className="absolute inset-0 z-[80] flex items-end bg-slate-950/50 px-3 pb-3 backdrop-blur-sm">
      <form
        onSubmit={submitForm}
        className="max-h-[92vh] w-full overflow-y-auto rounded-[2rem] bg-white p-5 shadow-2xl dark:bg-slate-900"
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-900 dark:text-blue-400">
              Formulário
            </p>

            <h2 className="mt-1 text-xl font-bold text-slate-950 dark:text-white">
              {modalTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseModal}
            className="rounded-2xl bg-slate-100 p-3 text-slate-700 transition active:scale-95 dark:bg-slate-800 dark:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {errors.length > 0 && (
          <div className="mb-5 rounded-2xl bg-rose-50 p-4 text-rose-800 ring-1 ring-rose-100 dark:bg-rose-950 dark:text-rose-100 dark:ring-rose-900">
            <div className="mb-2 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              <p className="text-sm font-bold">Corrija os seguintes pontos:</p>
            </div>

            <ul className="space-y-1 pl-6 text-sm">
              {errors.map((error) => (
                <li key={error} className="list-disc">
                  {error}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-4">
          {modal === "entrada" && (
            <>
              <TextInput
                label="Origem"
                value={origem}
                onChange={setOrigem}
                placeholder="Ex.: Salário, projeto, venda"
              />

              <SelectInput
                label="Categoria"
                value={categoriaEntrada}
                onChange={setCategoriaEntrada}
                options={entradaCategorias}
              />

              <TextInput
                label="Valor"
                value={valorEntrada}
                onChange={setValorEntrada}
                type="number"
                placeholder="Ex.: 50000"
              />

              {!isEditingEntrada && (
                <>
                  <SelectInput
                    label="Tipo de período"
                    value={tipoPeriodo}
                    onChange={(value) => setTipoPeriodo(value as PeriodType)}
                    options={["unico", "mensal"]}
                  />

                  {tipoPeriodo === "unico" ? (
                    <TextInput
                      label="Data"
                      value={dataUnicaISO}
                      onChange={setDataUnicaISO}
                      type="date"
                    />
                  ) : (
                    <>
                      <TextInput
                        label="Data início"
                        value={dataInicioISO}
                        onChange={setDataInicioISO}
                        type="date"
                      />

                      <TextInput
                        label="Data fim"
                        value={dataFimISO}
                        onChange={setDataFimISO}
                        type="date"
                      />
                    </>
                  )}
                </>
              )}

              {isEditingEntrada && (
                <TextInput
                  label="Data"
                  value={dataUnicaISO}
                  onChange={setDataUnicaISO}
                  type="date"
                />
              )}
            </>
          )}

          {modal === "despesa" && (
            <>
              <TextInput
                label="Descrição"
                value={tituloDespesa}
                onChange={setTituloDespesa}
                placeholder="Ex.: Supermercado, transporte, energia"
              />

              <SelectInput
                label="Categoria"
                value={categoriaDespesa}
                onChange={setCategoriaDespesa}
                options={despesaCategorias}
              />

              <SelectInput
                label="Verba associada"
                value={verbaDespesa}
                onChange={setVerbaDespesa}
                options={verbas.length ? verbas.map((verba) => verba.nome) : [""]}
              />

              <TextInput
                label="Valor"
                value={valorDespesa}
                onChange={setValorDespesa}
                type="number"
                placeholder="Ex.: 2500"
              />

              {!isEditingDespesa && (
                <>
                  <SelectInput
                    label="Tipo de período"
                    value={tipoPeriodo}
                    onChange={(value) => setTipoPeriodo(value as PeriodType)}
                    options={["unico", "mensal"]}
                  />

                  {tipoPeriodo === "unico" ? (
                    <TextInput
                      label="Data"
                      value={dataUnicaISO}
                      onChange={setDataUnicaISO}
                      type="date"
                    />
                  ) : (
                    <>
                      <TextInput
                        label="Data início"
                        value={dataInicioISO}
                        onChange={setDataInicioISO}
                        type="date"
                      />

                      <TextInput
                        label="Data fim"
                        value={dataFimISO}
                        onChange={setDataFimISO}
                        type="date"
                      />
                    </>
                  )}
                </>
              )}

              {isEditingDespesa && (
                <TextInput
                  label="Data"
                  value={dataUnicaISO}
                  onChange={setDataUnicaISO}
                  type="date"
                />
              )}
            </>
          )}

          {modal === "verba" && (
            <>
              <TextInput
                label="Nome da verba"
                value={nomeVerba}
                onChange={setNomeVerba}
                placeholder="Ex.: Alimentação, renda, transporte"
              />

              <TextInput
                label="Limite mensal"
                value={valorVerba}
                onChange={setValorVerba}
                type="number"
                placeholder="Ex.: 25000"
              />
            </>
          )}

          {modal === "perfil" && (
            <>
              <div className="flex items-center gap-4 rounded-3xl bg-slate-50 p-4 dark:bg-slate-800">
                <ProfileAvatar
                  profile={{
                    nome: nomePerfil,
                    email: emailPerfil,
                    cargo: cargoPerfil,
                    foto: fotoPerfil,
                  }}
                  size="md"
                />

                <div>
                  <p className="font-bold text-slate-950 dark:text-white">
                    {nomePerfil || "Nome do utilizador"}
                  </p>

                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {emailPerfil || "email@exemplo.com"}
                  </p>
                </div>
              </div>

              <TextInput
                label="Nome"
                value={nomePerfil}
                onChange={setNomePerfil}
                placeholder="Nome completo"
              />

              <TextInput
                label="Email"
                value={emailPerfil}
                onChange={setEmailPerfil}
                type="email"
                placeholder="email@exemplo.com"
              />

              <TextInput
                label="Cargo/descrição"
                value={cargoPerfil}
                onChange={setCargoPerfil}
                placeholder="Ex.: Gestor financeiro pessoal"
              />

              <div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Foto de perfil
                </span>

                <div className="mt-2 rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-100 dark:bg-slate-800 dark:ring-slate-700">
                  <div className="flex items-center gap-4">
                    <ProfileAvatar
                      profile={{
                        nome: nomePerfil,
                        email: emailPerfil,
                        cargo: cargoPerfil,
                        foto: fotoPerfil,
                      }}
                      size="md"
                    />

                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-950 dark:text-white">
                        Imagem do utilizador
                      </p>

                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Escolha uma imagem existente no Android para usar como foto
                        de perfil.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={handleChooseProfilePhoto}
                      disabled={isSelectingPhoto}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800 active:scale-95 disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                    >
                      <ImagePlus className="h-4 w-4" />
                      {isSelectingPhoto
                        ? "A abrir imagens..."
                        : "Escolher imagem do Android"}
                    </button>

                    {fotoPerfil && (
                      <button
                        type="button"
                        onClick={() => setFotoPerfil("")}
                        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700 transition hover:bg-rose-100 active:scale-95 dark:bg-rose-950 dark:text-rose-200"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remover foto
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <button
          type="submit"
          className="mt-6 w-full rounded-2xl bg-slate-950 px-4 py-4 text-sm font-bold text-white transition hover:bg-slate-800 active:scale-95 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
        >
          {isEditingEntrada || isEditingDespesa ? "Atualizar" : "Guardar"}
        </button>
      </form>
    </div>
  );
}