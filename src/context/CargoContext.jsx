import { createContext, useContext, useState } from 'react'
import { initialDeliveries, initialPickups } from '../data/mockData'
import { calculatePrice } from '../utils/priceCalculator'

const CargoContext = createContext()

export const useCargoContext = () => {
  const context = useContext(CargoContext)
  if (!context) {
    throw new Error('useCargoContext must be used within a CargoProvider')
  }
  return context
}

export const CargoProvider = ({ children }) => {
  const [deliveries, setDeliveries] = useState(initialDeliveries)
  const [pickups, setPickups] = useState(initialPickups)

  const generateTrackingNumber = (type) => {
    const prefix = 'KRG-2024-'
    const now = Date.now()
    const random = Math.floor(Math.random() * 1000)
    return `${prefix}${now}${random}`
  }

  const addDelivery = (delivery) => {
    const price = calculatePrice(delivery.packageWeight)
    const newDelivery = {
      ...delivery,
      id: Date.now().toString(),
      trackingNumber: generateTrackingNumber('delivery'),
      price: price,
      status: 'Teslim Edildi',
      createdAt: new Date().toISOString()
    }
    setDeliveries(prev => [newDelivery, ...prev])
    return newDelivery
  }

  const updateDelivery = (id, updatedData) => {
    const price = updatedData.packageWeight ? calculatePrice(updatedData.packageWeight) : undefined
    const dataToUpdate = price !== undefined ? { ...updatedData, price } : updatedData
    setDeliveries(prev =>
      prev.map(delivery =>
        delivery.id === id ? { ...delivery, ...dataToUpdate } : delivery
      )
    )
  }

  const deleteDelivery = (id) => {
    setDeliveries(prev => prev.filter(delivery => delivery.id !== id))
  }

  const addPickup = (pickup) => {
    const price = calculatePrice(pickup.packageWeight)
    const newPickup = {
      ...pickup,
      id: Date.now().toString(),
      trackingNumber: generateTrackingNumber('pickup'),
      price: price,
      status: 'Alındı',
      createdAt: new Date().toISOString()
    }
    setPickups(prev => [newPickup, ...prev])
    return newPickup
  }

  const updatePickup = (id, updatedData) => {
    const price = updatedData.packageWeight ? calculatePrice(updatedData.packageWeight) : undefined
    const dataToUpdate = price !== undefined ? { ...updatedData, price } : updatedData
    setPickups(prev =>
      prev.map(pickup =>
        pickup.id === id ? { ...pickup, ...dataToUpdate } : pickup
      )
    )
  }

  const deletePickup = (id) => {
    setPickups(prev => prev.filter(pickup => pickup.id !== id))
  }

  const value = {
    deliveries,
    pickups,
    addDelivery,
    updateDelivery,
    deleteDelivery,
    addPickup,
    updatePickup,
    deletePickup
  }

  return (
    <CargoContext.Provider value={value}>
      {children}
    </CargoContext.Provider>
  )
}
