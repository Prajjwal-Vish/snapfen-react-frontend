import { useState } from 'react'

export function usePasswordToggle() {
  const [showPassword, setShowPassword] = useState(false)
  return {
    inputType: showPassword ? 'text' : 'password',
    iconClass: showPassword ? 'fa-eye-slash' : 'fa-eye',
    toggle: () => setShowPassword(prev => !prev),
  }
}
