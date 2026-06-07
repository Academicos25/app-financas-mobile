import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";

type NotificationSummary = {
  totalGastosMensais: number;
  totalGastosAnuais: number;
};

export async function ativarNotificacoesFinanceiras({
  totalGastosMensais,
  totalGastosAnuais,
}: NotificationSummary) {
  if (!Capacitor.isNativePlatform()) {
    return {
      ok: false,
      message: "As notificações reais funcionam no Android instalado.",
    };
  }

  const permission = await LocalNotifications.requestPermissions();

  if (permission.display !== "granted") {
    return {
      ok: false,
      message: "Permissão de notificações não concedida.",
    };
  }

  await LocalNotifications.cancel({
    notifications: [{ id: 501 }, { id: 502 }, { id: 503 }],
  });

  const now = new Date();

  const testNotificationDate = new Date(now.getTime() + 5000);

  const monthlyDate = new Date();
  monthlyDate.setDate(28);
  monthlyDate.setHours(9, 0, 0, 0);

  if (monthlyDate <= now) {
    monthlyDate.setMonth(monthlyDate.getMonth() + 1);
  }

  const annualDate = new Date(now.getFullYear(), 11, 31, 9, 0, 0, 0);

  if (annualDate <= now) {
    annualDate.setFullYear(annualDate.getFullYear() + 1);
  }

  await LocalNotifications.schedule({
    notifications: [
      {
        id: 501,
        title: "Notificações financeiras ativadas",
        body: "Você receberá alertas sobre gastos mensais e anuais.",
        schedule: { at: testNotificationDate },
      },
      {
        id: 502,
        title: "Resumo mensal de gastos",
        body: `Gastos registados neste mês: ${totalGastosMensais.toLocaleString("pt-CV")} CVE.`,
        schedule: {
          at: monthlyDate,
          repeats: true,
          every: "month",
        },
      },
      {
        id: 503,
        title: "Resumo anual de gastos",
        body: `Gastos registados neste ano: ${totalGastosAnuais.toLocaleString("pt-CV")} CVE.`,
        schedule: {
          at: annualDate,
          repeats: true,
          every: "year",
        },
      },
    ],
  });

  return {
    ok: true,
    message: "Notificações financeiras ativadas no Android.",
  };
}