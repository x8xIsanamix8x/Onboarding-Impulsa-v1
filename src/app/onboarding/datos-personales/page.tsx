import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import { Box, Button, Container, Paper, Stack, Typography } from "@mui/material";
import AppHeader from "@/components/layout/AppHeader";

export default function DatosPersonalesPage() {
  return (
    <Box sx={{ minHeight: "100vh" }}>
      <AppHeader />
      <Container component="main" maxWidth="md" sx={{ py: { xs: 4, md: 7 } }}>
        <Button href="/onboarding" color="inherit" startIcon={<ArrowBackRounded />} sx={{ mb: 3 }}>
          Volver al inicio
        </Button>
        <Paper variant="outlined" sx={{ p: { xs: 3, sm: 5 }, borderRadius: 4 }}>
          <Stack spacing={1.5}>
            <Typography variant="body2" sx={{ color: "primary.light", fontWeight: 750 }}>
              PASO 1 DE 4
            </Typography>
            <Typography variant="h1" component="h1" sx={{ fontSize: { xs: "2rem", sm: "2.5rem" } }}>
              Datos personales
            </Typography>
            <Typography color="text.secondary">
              Esta será la siguiente pantalla del prototipo. El acceso desde la bienvenida ya está conectado.
            </Typography>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
