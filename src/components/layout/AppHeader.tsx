import KeyboardArrowDownRounded from "@mui/icons-material/KeyboardArrowDownRounded";
import NotificationsNoneRounded from "@mui/icons-material/NotificationsNoneRounded";
import { AppBar, Avatar, Badge, Box, Container, IconButton, Stack, Toolbar, Typography } from "@mui/material";
import ImpulsaLogo from "@/components/brand/ImpulsaLogo";

export default function AppHeader() {
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: "1px solid", borderColor: "divider", bgcolor: "rgba(255,255,255,0.94)", backdropFilter: "blur(16px)" }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: { xs: 68, sm: 76 } }}>
          <ImpulsaLogo />
          <Box sx={{ flexGrow: 1 }} />
          <IconButton aria-label="Notificaciones" sx={{ mr: { xs: 0.5, sm: 1.5 }, color: "text.secondary" }}>
            <Badge variant="dot" color="secondary">
              <NotificationsNoneRounded />
            </Badge>
          </IconButton>
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
            <Avatar sx={{ width: 40, height: 40, bgcolor: "primary.main", fontSize: 14, fontWeight: 750 }}>
              AM
            </Avatar>
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Typography variant="body2" sx={{ fontWeight: 750, color: "text.primary", lineHeight: 1.2 }}>
                Andrés Moreno
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Mi cuenta
              </Typography>
            </Box>
            <KeyboardArrowDownRounded sx={{ color: "text.secondary", display: { xs: "none", sm: "block" } }} />
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
