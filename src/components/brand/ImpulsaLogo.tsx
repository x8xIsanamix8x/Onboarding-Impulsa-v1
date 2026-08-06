import { Box, Stack, Typography } from "@mui/material";

type ImpulsaLogoProps = {
  compact?: boolean;
};

export default function ImpulsaLogo({ compact = false }: ImpulsaLogoProps) {
  return (
    <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
      <Box
        component="svg"
        viewBox="0 0 36 42"
        aria-hidden="true"
        sx={{ width: 29, height: 34, flexShrink: 0 }}
      >
        <path d="M18 2 33 33h-8.6L18 19.7 11.6 33H3L18 2Z" fill="#12106B" />
        <path d="m18 25.5 4.6 9.7L18 41l-4.6-5.8 4.6-9.7Z" fill="#F59E0B" />
      </Box>
      {!compact && (
        <Box>
          <Typography
            component="span"
            sx={{ display: "block", color: "primary.main", fontWeight: 800, lineHeight: 1.05 }}
          >
            Impulsa
          </Typography>
          <Typography
            component="span"
            variant="body2"
            sx={{ display: { xs: "none", sm: "block" }, color: "text.secondary", mt: 0.35 }}
          >
            Registro Persona Natural
          </Typography>
        </Box>
      )}
    </Stack>
  );
}
