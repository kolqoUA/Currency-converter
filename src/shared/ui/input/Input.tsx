import cls from './Input.module.scss'

interface InputProps {
  value?: string
  placeholder?: string
  onChange?: (value: string) => void
}

export const Input = ({ value, placeholder, onChange }: InputProps) => {
  return (
    <input
      className={cls.input}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange?.(e.target.value)}
    />
  )
}