import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import { Box, Button, Container, Paper, Stack, Typography } from "@mui/material";
import AppHeader from "@/components/layout/AppHeader";

export default function PerfilEconomicoPage() {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <AppHeader />
      <Container component="main" maxWidth="md" sx={{ py: { xs: 4, md: 7 } }}>
        <Button href="/mi-panel" color="inherit" startIcon={<ArrowBackRounded />} sx={{ mb: 3 }}>
          Volver a mi panel
        </Button>
        <Paper variant="outlined" sx={{ p: { xs: 3, sm: 5 }, borderRadius: 4 }}>
          <Stack spacing={1.5}>
            <Typography variant="body2" sx={{ color: "primary.light", fontWeight: 750 }}>
              PASO 2 DE 4
            </Typography>
            <Typography variant="h1" component="h1" sx={{ fontSize: { xs: "2rem", sm: "2.5rem" } }}>
              Perfil económico y PEP
            </Typography>
            <Typography color="text.secondary">
              Esta será la siguiente vista que diseñaremos. Por ahora, el enlace confirma la navegación del prototipo.
            </Typography>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
