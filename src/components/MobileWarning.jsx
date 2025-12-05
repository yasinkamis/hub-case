import { Box, Typography, Container, Paper } from '@mui/material'
import PhonelinkOffIcon from '@mui/icons-material/PhonelinkOff'

function MobileWarning() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f0f0f 0%, #000000 100%)',
        padding: 2
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={3}
          sx={{
            p: 4,
            textAlign: 'center',
            background: 'linear-gradient(145deg, rgba(30, 30, 35, 0.95) 0%, rgba(20, 20, 25, 0.98) 100%)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <PhonelinkOffIcon
            sx={{
              fontSize: 80,
              color: 'primary.main',
              mb: 3
            }}
          />
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, color: 'primary.main' }}>
            Mobil Desteklenmiyor
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mt: 2 }}>
            32bit Kargo uygulaması mobil cihazlarda çalışmamaktadır.
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1 }}>
            Lütfen masaüstü veya tablet cihazınızdan erişim sağlayın.
          </Typography>
        </Paper>
      </Container>
    </Box>
  )
}

export default MobileWarning
