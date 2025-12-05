export const calculatePrice = (weight) => {
  const weightNum = parseFloat(weight)

  if (isNaN(weightNum) || weightNum <= 0) {
    return 0
  }

  if (weightNum <= 5) {
    return 110
  } else if (weightNum <= 10) {
    return 120
  } else if (weightNum <= 30) {
    return 200
  } else {
    return 500
  }
}

export const PRICE_RANGES = [
  { min: 0, max: 5, price: 100, label: '0-5 kg' },
  { min: 5, max: 10, price: 120, label: '5-10 kg' },
  { min: 10, max: 30, price: 200, label: '10-30 kg' },
  { min: 30, max: null, price: 500, label: '30+ kg' }
]
