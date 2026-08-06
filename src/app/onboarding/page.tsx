import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import CreditCardRounded from "@mui/icons-material/CreditCardRounded";
import DescriptionOutlined from "@mui/icons-material/DescriptionOutlined";
import LockOutlined from "@mui/icons-material/LockOutlined";
import PersonOutlineRounded from "@mui/icons-material/PersonOutlineRounded";
import ScheduleRounded from "@mui/icons-material/ScheduleRounded";
import ShieldOutlined from "@mui/icons-material/ShieldOutlined";
import {
  alpha,
  AppBar,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import ImpulsaLogo from "@/components/brand/ImpulsaLogo";

const onboardingSteps = [
  {
    number: 1,
    title: "Datos personales",
    description: "Identidad, contacto y domicilio",
  },
  {
    number: 2,
    title: "Perfil económico y PEP",
    description: "Actividad económica y declaración",
  },
  {
    number: 3,
    title: "Información bancaria",
    description: "Cuentas y referencias bancarias",
  },
  {
    number: 4,
    title: "Revisar y enviar",
    description: "Confirma la información suministrada",
  },
];

const preparationItems = [
  {
    icon: DescriptionOutlined,
    title: "Documentos de identidad",
    description: "Ten a mano tu cédula de identidad y RIF vigentes.",
  },
  {
    icon: PersonOutlineRounded,
    title: "Información personal",
    description: "Necesitarás datos de contacto, domicilio y actividad económica.",
  },
  {
    icon: CreditCardRounded,
    title: "Información bancaria",
    description: "Podrás registrar tus cuentas y referencias bancarias.",
  },
];

export default function OnboardingWelcomePage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        backgroundImage:
          "radial-gradient(circle at 12% 12%, rgba(65, 78, 230, 0.10), transparent 27rem), radial-gradient(circle at 88% 32%, rgba(245, 158, 11, 0.08), transparent 24rem)",
      }}
    >
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          borderBottom: "1px solid",
          borderColor: "divider",
          bgcolor: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(18px)",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 68, sm: 78 } }}>
            <ImpulsaLogo />
            <Box sx={{ flex: 1 }} />
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ display: { xs: "none", md: "block" } }}
              >
                ¿Ya comenzaste tu registro?
              </Typography>
              <Button
                href="/mi-panel"
                variant="outlined"
                color="primary"
                sx={{ minHeight: 42, px: { xs: 1.75, sm: 2.5 } }}
              >
                Ir a mi registro
              </Button>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Container component="main" maxWidth="lg" sx={{ py: { xs: 4, sm: 6, lg: 8 } }}>
        <Box
          component="section"
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.03fr) minmax(430px, 0.97fr)" },
            gap: { xs: 4, md: 5, lg: 7 },
            alignItems: "center",
          }}
        >
          <Stack spacing={{ xs: 3, sm: 3.5 }}>
            <Chip
              icon={<ShieldOutlined />}
              label="Registro digital y seguro"
              sx={{
                alignSelf: "flex-start",
                color: "primary.main",
                bgcolor: "#EAEDFF",
                fontWeight: 750,
                "& .MuiChip-icon": { color: "primary.light" },
              }}
            />

            <Box>
              <Typography
                component="p"
                variant="body2"
                sx={{ color: "primary.light", fontWeight: 800, letterSpacing: "0.08em", mb: 1.5 }}
              >
                PERSONA NATURAL
              </Typography>
              <Typography
                component="h1"
                variant="h1"
                sx={{ maxWidth: 700, fontSize: { xs: "2.5rem", sm: "3.65rem", lg: "4.2rem" } }}
              >
                Tu registro, claro desde el primer paso
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ mt: 2.25, maxWidth: 640, fontSize: { sm: "1.125rem" } }}
              >
                Completa tu información a tu ritmo. Te guiaremos en cuatro fases y guardaremos tu avance
                automáticamente para que puedas continuar cuando quieras.
              </Typography>
            </Box>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ alignItems: { sm: "center" } }}>
              <Button
                href="/onboarding/datos-personales"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardRounded />}
                sx={{ minWidth: { sm: 225 } }}
              >
                Comenzar mi registro
              </Button>
              <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", color: "text.secondary", px: { sm: 1 } }}>
                <ScheduleRounded sx={{ fontSize: 20 }} />
                <Typography variant="body2">Puedes pausar y continuar después</Typography>
              </Stack>
            </Stack>

            <Stack
              direction="row"
              spacing={{ xs: 2, sm: 3 }}
              divider={<Divider orientation="vertical" flexItem />}
              sx={{ flexWrap: "wrap", rowGap: 2, pt: 0.5 }}
            >
              <Box>
                <Typography sx={{ fontWeight: 800, color: "text.primary" }}>4 fases</Typography>
                <Typography variant="body2" color="text.secondary">guiadas</Typography>
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 800, color: "text.primary" }}>10-15 min</Typography>
                <Typography variant="body2" color="text.secondary">aproximadamente</Typography>
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 800, color: "text.primary" }}>100% digital</Typography>
                <Typography variant="body2" color="text.secondary">desde cualquier lugar</Typography>
              </Box>
            </Stack>
          </Stack>

          <Paper
            component="aside"
            elevation={0}
            sx={{
              position: "relative",
              overflow: "hidden",
              color: "#FFFFFF",
              borderRadius: { xs: 4, sm: 5 },
              p: { xs: 3, sm: 4.5 },
              background: "linear-gradient(145deg, #080747 0%, #17178B 58%, #2939C8 100%)",
              boxShadow: "0 32px 70px rgba(18, 16, 107, 0.24)",
              "&::before": {
                content: '""',
                position: "absolute",
                width: 300,
                height: 300,
                borderRadius: "50%",
                top: -170,
                right: -115,
                border: "50px solid rgba(255,255,255,0.045)",
              },
              "&::after": {
                content: '""',
                position: "absolute",
                width: 180,
                height: 180,
                borderRadius: "50%",
                bottom: -110,
                left: -80,
                bgcolor: "rgba(245,158,11,0.14)",
                filter: "blur(2px)",
              },
            }}
          >
            <Stack spacing={3} sx={{ position: "relative", zIndex: 1 }}>
              <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
                <Box>
                  <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.68)", fontWeight: 650 }}>
                    TU PROCESO
                  </Typography>
                  <Typography component="h2" sx={{ mt: 0.5, fontSize: "1.5rem", fontWeight: 750 }}>
                    Cuatro pasos sencillos
                  </Typography>
                </Box>
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 2.5,
                    bgcolor: "rgba(255,255,255,0.1)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  <LockOutlined />
                </Box>
              </Stack>

              <Stack spacing={0}>
                {onboardingSteps.map((step, index) => (
                  <Stack key={step.number} direction="row" spacing={2}>
                    <Stack sx={{ alignItems: "center" }}>
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          display: "grid",
                          placeItems: "center",
                          flexShrink: 0,
                          borderRadius: "50%",
                          bgcolor: index === 0 ? "#FFFFFF" : "rgba(255,255,255,0.09)",
                          color: index === 0 ? "primary.main" : "rgba(255,255,255,0.82)",
                          border: "1px solid rgba(255,255,255,0.14)",
                          fontSize: 14,
                          fontWeight: 800,
                        }}
                      >
                        {step.number}
                      </Box>
                      {index < onboardingSteps.length - 1 && (
                        <Box sx={{ width: 1, height: 42, bgcolor: "rgba(255,255,255,0.17)" }} />
                      )}
                    </Stack>
                    <Box sx={{ pt: 0.2, pb: index < onboardingSteps.length - 1 ? 2.25 : 0 }}>
                      <Typography sx={{ fontWeight: 700 }}>{step.title}</Typography>
                      <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.66)", mt: 0.35 }}>
                        {step.description}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>

              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  color: "#FFFFFF",
                  bgcolor: "rgba(255,255,255,0.09)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                  <CheckCircleRounded sx={{ color: "#73E3AF" }} />
                  <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.82)" }}>
                    Solo te mostraremos información adicional cuando sea necesaria.
                  </Typography>
                </Stack>
              </Paper>
            </Stack>
          </Paper>
        </Box>

        <Box component="section" aria-labelledby="before-starting" sx={{ mt: { xs: 7, md: 9 } }}>
          <Box sx={{ textAlign: "center", mb: 3.5 }}>
            <Typography id="before-starting" variant="h2" sx={{ fontSize: { xs: "1.5rem", sm: "1.75rem" } }}>
              Antes de comenzar
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Tener esta información disponible hará tu registro más rápido.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 2,
            }}
          >
            {preparationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Paper
                  key={item.title}
                  variant="outlined"
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    borderColor: "divider",
                    bgcolor: alpha("#FFFFFF", 0.88),
                  }}
                >
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 2.25,
                      color: "primary.main",
                      bgcolor: "#EAEDFF",
                      mb: 2,
                    }}
                  >
                    <Icon />
                  </Box>
                  <Typography variant="h3">{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                    {item.description}
                  </Typography>
                </Paper>
              );
            })}
          </Box>
        </Box>

        <Stack
          component="footer"
          direction={{ xs: "column", sm: "row" }}
          spacing={1.25}
          sx={{
            alignItems: { sm: "center" },
            justifyContent: "space-between",
            mt: { xs: 6, md: 8 },
            pt: 3,
            borderTop: "1px solid",
            borderColor: "divider",
          }}
        >
          <Stack direction="row" spacing={0.8} sx={{ alignItems: "center", color: "text.secondary" }}>
            <LockOutlined sx={{ fontSize: 18 }} />
            <Typography variant="body2">Tu información será tratada de forma confidencial.</Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary">
            © 2026 Impulsa
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
