import { useState, useMemo } from 'react'
import {
  Box,
  Paper,
  TextField,
  Button,
  Grid,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Snackbar,
  Chip,
  Stack
} from '@mui/material'
import { Add, Edit, Delete, Inventory, Info } from '@mui/icons-material'
import { useCargoContext } from '../context/CargoContext'
import { calculatePrice, PRICE_RANGES } from '../utils/priceCalculator'

function PickupForm() {
  const { pickups, addPickup, updatePickup, deletePickup } = useCargoContext()

  const [formData, setFormData] = useState({
    senderName: '',
    senderPhone: '',
    senderAddress: '',
    receiverName: '',
    receiverPhone: '',
    packageWeight: '',
    packageDescription: '',
    pickupDate: ''
  })

  const [errors, setErrors] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [openDialog, setOpenDialog] = useState(false)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const calculatedPrice = useMemo(() => {
    return calculatePrice(formData.packageWeight)
  }, [formData.packageWeight])

  const validateForm = () => {
    const newErrors = {}

    if (!formData.senderName.trim()) {
      newErrors.senderName = 'Gönderen adı zorunludur'
    } else if (formData.senderName.trim().length < 3) {
      newErrors.senderName = 'Gönderen adı en az 3 karakter olmalıdır'
    }

    const phoneRegex = /^05\d{9}$/
    if (!formData.senderPhone.trim()) {
      newErrors.senderPhone = 'Gönderen telefonu zorunludur'
    } else if (!phoneRegex.test(formData.senderPhone.trim())) {
      newErrors.senderPhone = 'Geçerli bir telefon numarası giriniz (05xxxxxxxxx)'
    }

    if (!formData.senderAddress.trim()) {
      newErrors.senderAddress = 'Gönderen adresi zorunludur'
    } else if (formData.senderAddress.trim().length < 10) {
      newErrors.senderAddress = 'Adres en az 10 karakter olmalıdır'
    }

    if (!formData.receiverName.trim()) {
      newErrors.receiverName = 'Alıcı adı zorunludur'
    } else if (formData.receiverName.trim().length < 3) {
      newErrors.receiverName = 'Alıcı adı en az 3 karakter olmalıdır'
    }

    if (!formData.receiverPhone.trim()) {
      newErrors.receiverPhone = 'Alıcı telefonu zorunludur'
    } else if (!phoneRegex.test(formData.receiverPhone.trim())) {
      newErrors.receiverPhone = 'Geçerli bir telefon numarası giriniz (05xxxxxxxxx)'
    }

    if (!formData.packageWeight) {
      newErrors.packageWeight = 'Paket ağırlığı zorunludur'
    } else if (parseFloat(formData.packageWeight) <= 0) {
      newErrors.packageWeight = 'Paket ağırlığı 0\'dan büyük olmalıdır'
    } else if (parseFloat(formData.packageWeight) > 100) {
      newErrors.packageWeight = 'Paket ağırlığı 100 kg\'dan fazla olamaz'
    }

    if (!formData.packageDescription.trim()) {
      newErrors.packageDescription = 'Paket açıklaması zorunludur'
    } else if (formData.packageDescription.trim().length < 3) {
      newErrors.packageDescription = 'Paket açıklaması en az 3 karakter olmalıdır'
    }

    if (!formData.pickupDate) {
      newErrors.pickupDate = 'Alım tarihi zorunludur'
    } else {
      const selectedDate = new Date(formData.pickupDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (selectedDate < today) {
        newErrors.pickupDate = 'Alım tarihi bugünden önce olamaz'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) {
      setSnackbar({
        open: true,
        message: 'Lütfen tüm alanları doğru şekilde doldurun',
        severity: 'error'
      })
      return
    }

    if (editingId) {
      updatePickup(editingId, formData)
      setSnackbar({
        open: true,
        message: 'Alım kaydı başarıyla güncellendi',
        severity: 'success'
      })
    } else {
      addPickup(formData)
      setSnackbar({
        open: true,
        message: 'Alım kaydı başarıyla eklendi',
        severity: 'success'
      })
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      senderName: '',
      senderPhone: '',
      senderAddress: '',
      receiverName: '',
      receiverPhone: '',
      packageWeight: '',
      packageDescription: '',
      pickupDate: ''
    })
    setErrors({})
    setEditingId(null)
  }

  const handleEdit = (pickup) => {
    setFormData({
      senderName: pickup.senderName,
      senderPhone: pickup.senderPhone,
      senderAddress: pickup.senderAddress,
      receiverName: pickup.receiverName,
      receiverPhone: pickup.receiverPhone,
      packageWeight: pickup.packageWeight,
      packageDescription: pickup.packageDescription,
      pickupDate: pickup.pickupDate
    })
    setEditingId(pickup.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = (id) => {
    deletePickup(id)
    setOpenDialog(false)
    setSnackbar({
      open: true,
      message: 'Alım kaydı başarıyla silindi',
      severity: 'success'
    })
  }

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Inventory />
          {editingId ? 'Alım Kaydı Düzenle' : 'Yeni Alım Kaydı Ekle'}
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Gönderen Adı"
                name="senderName"
                value={formData.senderName}
                onChange={handleChange}
                error={!!errors.senderName}
                helperText={errors.senderName}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Gönderen Telefon"
                name="senderPhone"
                value={formData.senderPhone}
                onChange={handleChange}
                error={!!errors.senderPhone}
                helperText={errors.senderPhone}
                placeholder="05xxxxxxxxx"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Gönderen Adresi"
                name="senderAddress"
                value={formData.senderAddress}
                onChange={handleChange}
                error={!!errors.senderAddress}
                helperText={errors.senderAddress}
                multiline
                rows={2}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Alıcı Adı"
                name="receiverName"
                value={formData.receiverName}
                onChange={handleChange}
                error={!!errors.receiverName}
                helperText={errors.receiverName}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Alıcı Telefon"
                name="receiverPhone"
                value={formData.receiverPhone}
                onChange={handleChange}
                error={!!errors.receiverPhone}
                helperText={errors.receiverPhone}
                placeholder="05xxxxxxxxx"
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Paket Ağırlığı (kg)"
                name="packageWeight"
                type="number"
                value={formData.packageWeight}
                onChange={handleChange}
                error={!!errors.packageWeight}
                helperText={errors.packageWeight}
                inputProps={{ step: '0.1', min: '0', max: '100' }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Paket Açıklaması"
                name="packageDescription"
                value={formData.packageDescription}
                onChange={handleChange}
                error={!!errors.packageDescription}
                helperText={errors.packageDescription}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Alım Tarihi"
                name="pickupDate"
                type="date"
                value={formData.pickupDate}
                onChange={handleChange}
                error={!!errors.pickupDate}
                helperText={errors.pickupDate}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            {formData.packageWeight && calculatedPrice > 0 && (
              <Grid item xs={12}>
                <Alert severity="info" icon={<Info />}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    Hesaplanan Fiyat: {calculatedPrice} TL
                  </Typography>
                </Alert>
              </Grid>
            )}

            <Grid item xs={12}>
              <Box sx={{
                p: 2,
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1
              }}>
                <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Info fontSize="small" />
                  Fiyatlandırma Bilgisi
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
                  {PRICE_RANGES.map((range, index) => (
                    <Chip
                      key={index}
                      label={`${range.label}: ${range.price} TL`}
                      size="small"
                      color={
                        formData.packageWeight &&
                        parseFloat(formData.packageWeight) > range.min &&
                        (range.max === null || parseFloat(formData.packageWeight) <= range.max)
                          ? 'primary'
                          : 'default'
                      }
                    />
                  ))}
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={editingId ? <Edit /> : <Add />}
                >
                  {editingId ? 'Güncelle' : 'Ekle'}
                </Button>
                {editingId && (
                  <Button
                    variant="outlined"
                    // onClick={resetForm}
                  >
                    İptal
                  </Button>
                )}
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Alım Kayıtları
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Takip No</TableCell>
                <TableCell>Gönderen</TableCell>
                <TableCell>Adres</TableCell>
                <TableCell>Alıcı</TableCell>
                <TableCell>Ağırlık</TableCell>
                <TableCell>Açıklama</TableCell>
                <TableCell>Alım Tarihi</TableCell>
                <TableCell>Fiyat</TableCell>
                <TableCell>Durum</TableCell>
                <TableCell align="right">İşlemler</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pickups.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} align="center">
                    <Typography variant="body2" color="text.secondary">
                      Henüz alım kaydı bulunmamaktadır
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                pickups.map((pickup) => (
                  <TableRow key={pickup.id}>
                    <TableCell>{pickup.trackingNumber}</TableCell>
                    <TableCell>
                      {pickup.senderName}
                      <br />
                      <Typography variant="caption" color="text.secondary">
                        {pickup.senderPhone}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ maxWidth: 200 }}>{pickup.senderAddress}</TableCell>
                    <TableCell>
                      {pickup.receiverName}
                      <br />
                      <Typography variant="caption" color="text.secondary">
                        {pickup.receiverPhone}
                      </Typography>
                    </TableCell>
                    <TableCell>{pickup.packageWeight} kg</TableCell>
                    <TableCell>{pickup.packageDescription}</TableCell>
                    <TableCell>{pickup.pickupDate}</TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                        {pickup.price} TL
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" sx={{ color: 'success.main' }}>
                        {pickup.status}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleEdit(pickup)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => setOpenDialog(pickup.id)}
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <Stack sx={{ alignItems: 'flex-end' }}>
        <Typography variant="caption" gutterBottom>
          Toplam Kayıt (5)
        </Typography>
        </Stack>
      </Paper>

      <Dialog open={!!openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Alım Kaydını Sil</DialogTitle>
        <DialogContent>
          Bu alım kaydını silmek istediğinizden emin misiniz?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>İptal</Button>
          <Button onClick={() => handleDelete(openDialog)} color="error" variant="contained">
            Sil
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default PickupForm
