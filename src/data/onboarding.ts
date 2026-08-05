import AccountBalanceWalletOutlined from "@mui/icons-material/AccountBalanceWalletOutlined";
import BadgeOutlined from "@mui/icons-material/BadgeOutlined";
import FactCheckOutlined from "@mui/icons-material/FactCheckOutlined";
import TrendingUpRounded from "@mui/icons-material/TrendingUpRounded";

export const phases = [
  {
    number: 1,
    title: "Datos personales",
    shortDescription: "Identidad, contacto y domicilio",
    status: "Completa",
    state: "complete" as const,
    icon: BadgeOutlined,
  },
  {
    number: 2,
    title: "Perfil económico y PEP",
    shortDescription: "Actividad económica y declaración",
    status: "En progreso",
    state: "active" as const,
    icon: TrendingUpRounded,
  },
  {
    number: 3,
    title: "Información bancaria",
    shortDescription: "Cuentas y referencias bancarias",
    status: "No iniciada",
    state: "pending" as const,
    icon: AccountBalanceWalletOutlined,
  },
  {
    number: 4,
    title: "Revisar y enviar",
    shortDescription: "Confirma tus datos y declaraciones",
    status: "No iniciada",
    state: "pending" as const,
    icon: FactCheckOutlined,
  },
];
