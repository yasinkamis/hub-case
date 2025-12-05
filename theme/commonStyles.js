// Ortak stil değişkenleri - tüm componentlerde tutarlılık için

export const COMMON_STYLES = {
  // Paper stilleri
  paper: {
    elevation: 0,
    sx: {
      p: 3,
      bgcolor: 'background.paper',
      border: '1px solid',
      borderColor: 'divider',
      borderRadius: 2,
    },
  },

  // Buton stilleri
  button: {
    primary: {
      variant: 'contained',
      sx: {
        textTransform: 'none',
        fontWeight: 500,
        px: 3,
        py: 1,
      },
    },
    secondary: {
      variant: 'outlined',
      sx: {
        textTransform: 'none',
        fontWeight: 500,
        px: 3,
        py: 1,
      },
    },
    small: {
      size: 'small',
      sx: {
        textTransform: 'none',
        fontWeight: 500,
      },
    },
  },

  // Alert stilleri
  alert: {
    info: {
      severity: 'info',
      sx: { mb: 3, fontSize: '0.875rem' },
    },
    error: {
      severity: 'error',
      sx: { mb: 2, fontSize: '0.875rem' },
    },
    success: {
      severity: 'success',
      sx: { mb: 2, fontSize: '0.875rem' },
    },
    warning: {
      severity: 'warning',
      sx: { mb: 2, fontSize: '0.875rem' },
    },
  },

  // Typography stilleri
  typography: {
    heading: {
      variant: 'h6',
      sx: {
        mb: 2,
        fontWeight: 500,
      },
    },
    subheading: {
      variant: 'subtitle2',
      sx: {
        mb: 1,
        fontWeight: 500,
      },
    },
  },

  // List stilleri
  list: {
    dense: true,
    sx: {
      maxHeight: 300,
      overflow: 'auto',
      mb: 2,
    },
  },

  // ListItem stilleri
  listItem: {
    success: {
      sx: {
        bgcolor: 'success.dark',
        mb: 0.5,
        borderRadius: 1,
      },
    },
    error: {
      sx: {
        bgcolor: 'error.dark',
        mb: 0.5,
        borderRadius: 1,
      },
    },
  },

  // TextField stilleri
  textField: {
    size: 'small',
    fullWidth: true,
  },

  // Chip stilleri
  chip: {
    size: 'small',
  },

  // Container stilleri
  container: {
    maxWidth: 'lg',
    sx: { py: 3 },
  },

  // Box grid stilleri
  flexContainer: {
    display: 'flex',
    gap: 2,
    flexWrap: 'wrap',
  },

  // Loading container
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '200px',
  },

  // Progress bar
  progressBox: {
    mb: 2,
  },
};
