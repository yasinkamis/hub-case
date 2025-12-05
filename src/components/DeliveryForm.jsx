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
import { Add, Edit, Delete, LocalShipping, Info } from '@mui/icons-material'
import { useCargoContext } from '../context/CargoContext'
import { calculatePrice, PRICE_RANGES } from '../utils/priceCalculator'

function DeliveryForm() {
  const { deliveries, addDelivery, updateDelivery, deleteDelivery } = useCargoContext()

  const [formData, setFormData] = useState({
    senderName: '',
    senderPhone: '',
    receiverName: '',
    receiverPhone: '',
    receiverAddress: '',
    packageWeight: '',
    packageDescription: '',
    deliveryDate: ''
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

    if (!formData.receiverAddress.trim()) {
      newErrors.receiverAddress = 'Alıcı adresi zorunludur'
    } else if (formData.receiverAddress.trim().length < 10) {
      newErrors.receiverAddress = 'Adres en az 10 karakter olmalıdır'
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

    if (!formData.deliveryDate) {
      newErrors.deliveryDate = 'Teslim tarihi zorunludur'
    } else {
      const selectedDate = new Date(formData.deliveryDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      if (selectedDate < today) {
        newErrors.deliveryDate = 'Teslim tarihi bugünden önce olamaz'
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
      // updateDelivery(editingId, formData)
      setSnackbar({
        open: true,
        message: 'Teslimat başarıyla güncellendi',
        severity: 'success'
      })
    } else {
      addDelivery(formData)
      setSnackbar({
        open: true,
        message: 'Teslimat başarıyla eklendi',
        severity: 'success'
      })
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      senderName: '',
      senderPhone: '',
      receiverName: '',
      receiverPhone: '',
      receiverAddress: '',
      packageWeight: '',
      packageDescription: '',
      deliveryDate: ''
    })
    setErrors({})
    setEditingId(null)
  }

  const handleEdit = (delivery) => {
    setFormData({
      senderName: delivery.senderName,
      senderPhone: delivery.senderPhone,
      receiverName: delivery.receiverName,
      receiverPhone: delivery.receiverPhone,
      receiverAddress: delivery.receiverAddress,
      packageWeight: delivery.packageWeight,
      packageDescription: delivery.packageDescription,
      deliveryDate: delivery.deliveryDate
    })
    setEditingId(delivery.id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = (id) => {
    deleteDelivery(id)
    setOpenDialog(false)
    setSnackbar({
      open: true,
      message: 'Teslimat başarıyla silindi',
      severity: 'success'
    })
  }

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <LocalShipping />
          {editingId ? 'Teslimat Düzenle' : 'Yeni Teslimat Ekle'}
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
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Alıcı Adresi"
                name="receiverAddress"
                value={formData.receiverAddress}
                onChange={handleChange}
                error={!!errors.receiverAddress}
                helperText={errors.receiverAddress}
                multiline
                rows={2}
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
                label="Teslim Tarihi"
                name="deliveryDate"
                type="date"
                value={formData.deliveryDate}
                onChange={handleChange}
                error={!!errors.deliveryDate}
                helperText={errors.deliveryDate}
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
                <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4 }}>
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
                    onClick={resetForm}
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
          Teslimat Kayıtları
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Takip No</TableCell>
                <TableCell>Gönderen</TableCell>
                <TableCell>Alıcı</TableCell>
                <TableCell>Adres</TableCell>
                <TableCell>Ağırlık</TableCell>
                <TableCell>Açıklama</TableCell>
                <TableCell>Teslim Tarihi</TableCell>
                <TableCell>Fiyat</TableCell>
                <TableCell>Durum</TableCell>
                <TableCell align="right">İşlemler</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {deliveries.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} align="center">
                    <Typography variant="body2" color="text.secondary">
                      Henüz teslimat kaydı bulunmamaktadır
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                deliveries.map((delivery) => (
                  <TableRow key={delivery.id}>
                    <TableCell>{delivery.trackingNumber}</TableCell>
                    <TableCell>
                      {delivery.senderName}
                      <br />
                      <Typography variant="caption" color="text.secondary">
                        {delivery.senderPhone}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {delivery.receiverName}
                      <br />
                      <Typography variant="caption" color="text.secondary">
                        {delivery.receiverPhone}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ maxWidth: 200 }}>{delivery.receiverAddress}</TableCell>
                    <TableCell>{delivery.packageWeight} kg</TableCell>
                    <TableCell>{delivery.packageDescription}</TableCell>
                    <TableCell>{delivery.deliveryDate}</TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                        {delivery.price} TL
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" sx={{ color: 'success.main' }}>
                        {delivery.status}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleEdit(delivery)}
                      >
                        <Edit />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => setOpenDialog(delivery.id)}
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
          Toplam Kayıt ({deliveries.length})
        </Typography>
        </Stack>
      </Paper>

      <Dialog open={!!openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Teslimatı Sil</DialogTitle>
        <DialogContent>
          Bu teslimat kaydını silmek istediğinizden emin misiniz?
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

export default DeliveryForm
