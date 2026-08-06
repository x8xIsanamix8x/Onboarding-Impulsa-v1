import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import HelpOutlineRounded from "@mui/icons-material/HelpOutlineRounded";
import LockOutlined from "@mui/icons-material/LockOutlined";
import ScheduleRounded from "@mui/icons-material/ScheduleRounded";
import ShieldOutlined from "@mui/icons-material/ShieldOutlined";
import {
  alpha,
  Box,
  Button,
  Chip,
  Container,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import AppHeader from "@/components/layout/AppHeader";
import { phases } from "@/data/onboarding";

const phaseColors = {
  complete: { color: "#16865B", background: "#E7F7F0", border: "#BDE8D6" },
  active: { color: "#2537D7", background: "#EEF0FF", border: "#C9CFFF" },
  pending: { color: "#68738F", background: "#F3F5F9", border: "#E1E5EE" },
};

export default function MiPanelPage() {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <AppHeader />

      <Container component="main" maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
        <Stack spacing={{ xs: 3, md: 4 }}>
          <Box>
            <Typography variant="body2" sx={{ color: "primary.light", fontWeight: 750, mb: 0.75 }}>
              TU REGISTRO
            </Typography>
            <Typography variant="h1" component="h1">
              Hola, Andrés
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: 620 }}>
              Ya completaste la primera fase. Continúa desde donde lo dejaste cuando estés listo.
            </Typography>
          </Box>

          <Paper
            component="section"
            variant="outlined"
            sx={{
              position: "relative",
              overflow: "hidden",
              borderColor: alpha("#12106B", 0.14),
              borderRadius: { xs: 3, md: 4 },
              boxShadow: "0 24px 60px rgba(20, 30, 82, 0.08)",
              "&::after": {
                content: '""',
                position: "absolute",
                width: 300,
                height: 300,
                borderRadius: "50%",
                right: -115,
                top: -170,
                background: "linear-gradient(145deg, rgba(70,78,232,0.12), rgba(245,158,11,0.06))",
                pointerEvents: "none",
              },
            }}
          >
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={{ xs: 3, md: 6 }}
              sx={{ position: "relative", zIndex: 1, p: { xs: 3, sm: 4, md: 5 }, alignItems: { md: "center" } }}
            >
              <Stack spacing={2.25} sx={{ flex: 1, minWidth: 0 }}>
                <Chip
                  label="Próxima acción"
                  size="small"
                  sx={{ alignSelf: "flex-start", color: "primary.main", bgcolor: "#ECEEFF", fontWeight: 750 }}
                />
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 650, mb: 0.75 }}>
                    PASO 2 DE 4
                  </Typography>
                  <Typography component="h2" sx={{ fontSize: { xs: "1.5rem", sm: "1.85rem" }, fontWeight: 750, letterSpacing: "-0.025em" }}>
                    Perfil económico y PEP
                  </Typography>
                  <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 600 }}>
                    Cuéntanos sobre tu actividad económica y completa una breve declaración regulatoria.
                  </Typography>
                </Box>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ alignItems: { sm: "center" } }}>
                  <Button variant="contained" size="large" endIcon={<ArrowForwardRounded />} href="/onboarding/perfil-economico">
                    Continuar registro
                  </Button>
                  <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", color: "text.secondary", px: { sm: 1 } }}>
                    <ScheduleRounded sx={{ fontSize: 19 }} />
                    <Typography variant="body2">Aproximadamente 5 minutos</Typography>
                  </Stack>
                </Stack>
              </Stack>

              <Paper
                elevation={0}
                sx={{
                  width: { xs: "100%", md: 300 },
                  p: 3,
                  borderRadius: 3,
                  bgcolor: alpha("#F0F2FF", 0.78),
                  border: "1px solid",
                  borderColor: "#DBDFF8",
                }}
              >
                <Stack spacing={1.5}>
                  <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "baseline" }}>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      Progreso general
                    </Typography>
                    <Typography sx={{ color: "primary.main", fontWeight: 800 }}>38%</Typography>
                  </Stack>
                  <LinearProgress variant="determinate" value={38} aria-label="38% del registro completado" />
                  <Typography variant="body2" color="text.secondary">
                    1 de 4 fases completada
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Último guardado: hoy, 10:51 a. m.
                  </Typography>
                </Stack>
              </Paper>
            </Stack>
          </Paper>

          <Box component="section" aria-labelledby="process-title">
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ mb: 2.25, justifyContent: "space-between" }}>
              <Box>
                <Typography id="process-title" variant="h2">
                  Tu proceso
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  Completa las fases a tu ritmo. Guardaremos tu avance automáticamente.
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: "primary.main", fontWeight: 700, alignSelf: { sm: "flex-end" } }}>
                38% completado
              </Typography>
            </Stack>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
                gap: 2,
              }}
            >
              {phases.map((phase) => {
                const colors = phaseColors[phase.state];
                const Icon = phase.icon;
                return (
                  <Paper
                    key={phase.number}
                    variant="outlined"
                    sx={{
                      p: 2.5,
                      minHeight: 218,
                      borderRadius: 3,
                      borderColor: phase.state === "active" ? "primary.light" : "divider",
                      borderWidth: phase.state === "active" ? 2 : 1,
                      boxShadow: phase.state === "active" ? "0 14px 32px rgba(36,53,208,0.08)" : "none",
                    }}
                  >
                    <Stack spacing={2} sx={{ height: "100%" }}>
                      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                        <Box
                          sx={{
                            width: 43,
                            height: 43,
                            display: "grid",
                            placeItems: "center",
                            borderRadius: 2.25,
                            color: colors.color,
                            bgcolor: colors.background,
                            border: "1px solid",
                            borderColor: colors.border,
                          }}
                        >
                          <Icon sx={{ fontSize: 23 }} />
                        </Box>
                        <Box
                          sx={{
                            width: 27,
                            height: 27,
                            display: "grid",
                            placeItems: "center",
                            borderRadius: "50%",
                            color: phase.state === "complete" ? "#FFFFFF" : colors.color,
                            bgcolor: phase.state === "complete" ? colors.color : colors.background,
                            fontSize: 13,
                            fontWeight: 800,
                          }}
                        >
                          {phase.state === "complete" ? <CheckRounded sx={{ fontSize: 18 }} /> : phase.number}
                        </Box>
                      </Stack>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h3">{phase.title}</Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
                          {phase.shortDescription}
                        </Typography>
                      </Box>
                      <Chip
                        label={phase.status}
                        size="small"
                        sx={{ alignSelf: "flex-start", color: colors.color, bgcolor: colors.background, fontWeight: 700 }}
                      />
                    </Stack>
                  </Paper>
                );
              })}
            </Box>
          </Box>

          <Paper
            component="section"
            variant="outlined"
            sx={{ p: { xs: 2.5, sm: 3 }, borderRadius: 3, borderColor: "divider" }}
          >
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2.5} sx={{ alignItems: { sm: "center" } }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  flexShrink: 0,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 2.5,
                  color: "primary.main",
                  bgcolor: "#ECEEFF",
                }}
              >
                <ShieldOutlined />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h3">Tu información está protegida</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  Tratamos tus datos de forma confidencial y solo los utilizamos para evaluar tu registro.
                </Typography>
              </Box>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
                <Button variant="text" color="inherit" startIcon={<HelpOutlineRounded />}>
                  Necesito ayuda
                </Button>
                <Button variant="text" color="inherit" startIcon={<LockOutlined />}>
                  Privacidad
                </Button>
              </Stack>
            </Stack>
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
}
