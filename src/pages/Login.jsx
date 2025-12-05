import { useState } from 'react'
import {
  Box,
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
  IconButton
} from '@mui/material'
import { Visibility, VisibilityOff, Login as LoginIcon } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'

const VALID_USERNAME = '32bit'
const VALID_PASSWORD = '3232'

function Login({ onLogin }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })
  const [errors, setErrors] = useState({
    username: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState('')

  const validateForm = () => {
    let isValid = true
    const newErrors = {
      username: '',
      password: ''
    }

    if (!formData.username.trim()) {
      newErrors.username = 'Kullanıcı adı zorunludur'
      isValid = false
    } else if (formData.username.trim().length < 3) {
      newErrors.username = 'Kullanıcı adı en az 3 karakter olmalıdır'
      isValid = false
    }

    if (!formData.password) {
      newErrors.password = 'Şifre zorunludur'
      isValid = false
    } else if (formData.password.length < 4) {
      newErrors.password = 'Şifre en az 4 karakter olmalıdır'
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setErrors(prev => ({
      ...prev,
      [name]: ''
    }))
    setLoginError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    if (formData.username.trim() === VALID_USERNAME && formData.password === VALID_PASSWORD) {
      onLogin()
      navigate('/dashboard')
    } else {
      setLoginError('Kullanıcı adı veya şifre hatalı! (32bit / 3232)')
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0f0f0f 0%, #000000 100%)',
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={6}
          sx={{
            p: 4,
            background: 'linear-gradient(145deg, rgba(30, 30, 35, 0.95) 0%, rgba(20, 20, 25, 0.98) 100%)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.2)',
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <img
              src="/32Bit_TransparentBG_1500x434 (2).png"
              alt="32bit Logo"
              style={{
                maxWidth: '250px',
                width: '100%',
                height: 'auto',
                marginBottom: '16px'
              }}
            />
            <Typography variant="h5" sx={{ fontWeight: 600, color: 'text.primary' }}>
              Kargo Yönetim Sistemi
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
              Devam etmek için giriş yapın
            </Typography>
          </Box>

          {loginError && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {loginError}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Kullanıcı Adı"
              name="username"
              value={formData.username}
              onChange={handleChange}
              error={!!errors.username}
              helperText={errors.username}
              sx={{ mb: 2 }}
              autoComplete="username"
              autoFocus
            />

            <TextField
              fullWidth
              label="Şifre"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
              sx={{ mb: 3 }}
              autoComplete="current-password"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              startIcon={<LoginIcon />}
              sx={{
                py: 1.5,
                background: 'linear-gradient(135deg, #C24747 0%, #E85D5D 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #AC2424 0%, #C24747 100%)',
                  boxShadow: '0 6px 20px rgba(194, 71, 71, 0.5)',
                }
              }}
            >
              Giriş Yap
            </Button>
          </form>

          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Demo Giriş: 32bit / 3232
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  )
}

export default Login
